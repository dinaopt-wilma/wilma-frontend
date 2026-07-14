import amqp, {Channel, ChannelModel} from 'amqplib';
import {v4 as uuidv4} from 'uuid';

export interface LexRequest {
    type: 'GET_DEFINITION' | 'SEARCH_WORDS';
    apiName: string;
    correlationId: string;
    payload: {
        word?: string;
        searchQuery?: string;
    };
}

export interface LexResponse {
    type: string;
    apiName: string;
    correlationId: string;
    error?: string;
    payload?: {
        word?: string;
        definition?: string;
        searchResults?: string[];
        source?: string;
    };
}

export class LexServClient {
    private static instance: LexServClient;
    private connection: ChannelModel | null = null;
    private channel: Channel | null = null;
    private replyQueue: string = '';
    private responseHandlers: Map<string, (response: LexResponse) => void> = new Map();

    private constructor() {
    }

    public static async getInstance(): Promise<LexServClient> {
        if (!LexServClient.instance) {
            LexServClient.instance = new LexServClient();
            await LexServClient.instance.initialize();
        }
        return LexServClient.instance;
    }

    private async initialize() {
        if (!process.env.RABBITMQ_URL) {
            throw new Error('RABBITMQ_URL not configured');
        }

        const reconnectDelay = 3000; // 3 seconds

        const connect = async (): Promise<void> => {
            try {
                console.log('Attempting to connect to RabbitMQ...');
                this.connection = await amqp.connect(process.env.RABBITMQ_URL!, {timeout: 5000});
                this.channel = await this.connection.createChannel();

                // use Direct Reply-to pseudo-queue
                this.replyQueue = 'amq.rabbitmq.reply-to';

                await this.channel.consume(
                    this.replyQueue,
                    (msg) => {
                        if (!msg) return;

                        const correlationId = msg.properties.correlationId;
                        const handler = this.responseHandlers.get(correlationId);

                        if (handler) {
                            const response: LexResponse = JSON.parse(msg.content.toString());
                            handler(response);
                            this.responseHandlers.delete(correlationId);
                        }
                    },
                    {noAck: true} // must be true for Direct Reply-to
                );

                this.connection.on('close', async () => {
                    console.log('RabbitMQ connection closed.');
                    await this.reconnect();
                });

                this.connection.on('error', (err) => {
                    console.error('RabbitMQ connection error: ', err);
                });
            } catch (error) {
                console.error('Failed to initialize RabbitMQ connection:', error);
                setTimeout(connect, reconnectDelay);
            }
        };

        await connect();
    }

    private async reconnect(): Promise<void> {
        console.log('Reconnecting in 3 seconds...');
        setTimeout(async () => {
            await this.initialize();
        }, 3000);
    }

    private async sendRequest(request: LexRequest, timeoutMs = 1000): Promise<LexResponse> {
        if (!this.channel) {
            throw new Error('RabbitMQ channel not initialized');
        }

        return new Promise<LexResponse>((resolve, reject) => {
            const timer = setTimeout(() => {
                this.responseHandlers.delete(request.correlationId);
                reject(new Error(`Timeout waiting for response (correlationId=${request.correlationId})`));
            }, timeoutMs);

            this.responseHandlers.set(request.correlationId, (response: LexResponse) => {
                clearTimeout(timer);
                this.responseHandlers.delete(request.correlationId);

                if (response.error) {
                    reject(new Error(response.error));
                } else {
                    resolve(response);
                }
            });

            try {
                this.channel!.sendToQueue(
                    'lexservice.request',
                    Buffer.from(JSON.stringify(request)),
                    {
                        correlationId: request.correlationId,
                        replyTo: this.replyQueue,
                        persistent: true,
                    }
                );
            } catch (err) {
                clearTimeout(timer);
                this.responseHandlers.delete(request.correlationId);
                reject(err);
            }
        });
    }

    public async getDefinition(word: string, api: string): Promise<LexResponse> {
        const request: LexRequest = {
            type: 'GET_DEFINITION',
            apiName: api,
            correlationId: uuidv4(),
            payload: {
                word: word
            }
        };

        return await this.sendRequest(request);
    }

    public async searchWord(query: string, api: string): Promise<LexResponse> {
        const request: LexRequest = {
            type: 'SEARCH_WORDS',
            apiName: api,
            correlationId: uuidv4(),
            payload: {
                searchQuery: query
            }
        };

        return await this.sendRequest(request);
    }

    public async close() {
        if (this.channel) {
            await this.channel.close();
        }
        if (this.connection) {
            await this.connection.close();
        }
    }
}

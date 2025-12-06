import amqp, {Channel, ChannelModel} from 'amqplib';
import {v4 as uuidv4} from 'uuid';

export interface AIMessage {
    role: string;
    content: string;
}

export interface AIResponse {
    correlationId: string;
    content: string;
    error?: string;
}

export class AIServClient {
    private static instance: AIServClient;
    private connection: ChannelModel | null = null;
    private channel: Channel | null = null;
    private replyQueue: string = '';
    private responseHandlers: Map<string, (response: AIResponse) => void> = new Map();

    private constructor() {}

    public static async getInstance(): Promise<AIServClient> {
        if (!AIServClient.instance) {
            AIServClient.instance = new AIServClient();
            await AIServClient.instance.initialize();
        }
        return AIServClient.instance;
    }

    private async initialize() {
        if (!process.env.RABBITMQ_URL) {
            throw new Error('RABBITMQ_URL not configured');
        }

        const reconnectDelay = 3000;

        const connect = async (): Promise<void> => {
            try {
                console.log('Attempting to connect to RabbitMQ...');
                this.connection = await amqp.connect(process.env.RABBITMQ_URL!);
                this.channel = await this.connection.createChannel();

                this.replyQueue = 'amq.rabbitmq.reply-to';

                await this.channel?.consume(
                    this.replyQueue,
                    (msg) => {
                        if (!msg) return;

                        const correlationId = msg.properties.correlationId;
                        const handler = this.responseHandlers.get(correlationId);

                        if (handler) {
                            const content = msg.content.toString();
                            const response: AIResponse = {
                                correlationId,
                                content: content.startsWith('ERROR:') ? '' : content,
                                error: content.startsWith('ERROR:') ? content.substring(7) : undefined
                            };
                            handler(response);
                            this.responseHandlers.delete(correlationId);
                        }
                    },
                    {noAck: true}
                );

                this.connection.on('close', async () => {
                    console.log('RabbitMQ connection closed.');
                    await this.reconnect();
                });

                this.connection.on('error', (err: any) => {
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

    public async sendPrompt(messages: AIMessage[]): Promise<AIResponse> {
        if (!this.channel) {
            throw new Error('RabbitMQ channel not initialized');
        }

        const correlationId = uuidv4();

        return new Promise((resolve) => {
            this.responseHandlers.set(correlationId, resolve);

            this.channel!.sendToQueue(
                'ai_prompts',
                Buffer.from(JSON.stringify(messages)),
                {
                    correlationId: correlationId,
                    replyTo: this.replyQueue,
                    persistent: true
                }
            );
        });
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
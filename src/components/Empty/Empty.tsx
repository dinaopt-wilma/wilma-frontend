import Image from "next/image";

export default function Empty({text}: { text?: string }) {
    return (
            <div className={"flex flex-col justify-center items-center text-center w-full h-full"}>
                <Image src={"/images/wilma/thinking.png"} alt="Wilma Thinking" width={200} height={200}/>
                {text ? text : "Hier gibt es noch nichts zu sehen."}
            </div>
    )
}
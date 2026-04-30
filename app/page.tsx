import Image from "next/image";

export default function Home() {
    return (
        <main className="relative min-h-screen flex px-40 bg-white">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-70"
                style={{backgroundImage: "url('/paper-texture.webp')"}}
            />

            <div className="absolute inset-0 bg-[#F5F0E1] opacity-20"/>

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-20">
                <div className="relative w-172.25 h-130.5">
                    <Image
                        src="/profile-tape.png"
                        alt="tape"
                        width={170}
                        height={60}
                        className="absolute -top-9 -left-15 rotate-[-25deg] z-20 opacity-90"
                    />

                    <Image
                        src="/profile-tape.png"
                        alt="tape"
                        width={170}
                        height={40}
                        className="absolute -bottom-11 -right-18 rotate-[-10deg] z-20 opacity-90"
                    />

                    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl">

                        <Image
                            src="/portrait.jpeg"
                            alt="Rachel"
                            fill
                            className="object-cover object-[center_30%]"
                        />

                        <div className="absolute inset-0 bg-[#F2D2B6] opacity-5"/>
                    </div>
                </div>

                <div className="mt-[-30]">
                    <p className="text-4xl text-[#4A403A] mb-7">Hi, nice to meet you!</p>
                    <h1 className="text-5xl font-bold text-[#2a211b]">I’m Rachel :)</h1>
                </div>

            </div>
        </main>
    );
}
import Image from "next/image";

export default function Home() {
    return (
        <main className="relative min-h-screen flex px-40 bg-white">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-70"
                style={{ backgroundImage: "url('/paper-texture.webp')" }}
            />

            <div className="absolute inset-0 bg-[#F5F0E1] opacity-20" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-20">
                <div className="w-172.25 h-130.5 relative rounded-2xl overflow-hidden shadow-xl">
                    <Image
                        src="/portrait.jpeg"
                        alt="Rachel"
                        fill
                        className="object-cover object-[center_30%]"
                    />

                    <div className="absolute inset-0 bg-[#F2D2B6] opacity-5" />
                </div>

                <div className="mt-[-30]">
                    <p className="text-4xl text-[#4A403A] mb-7">Hi, nice to meet you!</p>
                    <h1 className="text-5xl font-bold text-[#2a211b]">I’m Rachel :)</h1>
                </div>

            </div>
        </main>
    );
}
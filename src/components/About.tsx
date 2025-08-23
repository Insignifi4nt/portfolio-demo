import Image from "next/image";

export default function About() {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8">About</h2>
      <div className="md:grid md:grid-cols-2 md:items-start gap-8">
        <div className="max-w-2xl md:pr-8">
          <p className="text-lg text-muted mb-6">
            I completed a Bachelor’s in Industrial Engineering and Robotics, and I&#39;m starting a master&#39;s soon so... I&#39;m a student again. I&#39;m based in Bucharest and I enjoy building end-to-end prototypes across CAD/CAM, robotics simulation, RAG systems, and web interfaces.
          </p>
          <p className="text-lg text-muted">
            Right now I&#39;m exploring how retrieval-augmented generation can streamline technical troubleshooting and documentation. I prefer robust, locally controlled systems that solve real problems without unnecessary complexity.
          </p>
        </div>
        <div className="mt-8 md:mt-0 flex justify-center md:justify-end">
          <Image
            src="/images/profile.jpg"
            alt="Profile photo"
            width={256}
            height={256}
            className="rounded-full object-cover w-48 h-48 md:w-64 md:h-64 shadow-lg"
            priority
          />
        </div>
      </div>
    </div>
  );
}

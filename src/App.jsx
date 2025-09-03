import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Heart } from "lucide-react";

export default function WeddingInvite() {
  const weddingDate = new Date("2025-10-11T15:00:00");
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = weddingDate.getTime() - now.getTime();
      if (diff <= 0) return setTimeLeft("Chegou o grande dia!");
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      setTimeLeft(`${days}d ${hours}h ${minutes}m`);
    };
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-full max-w-2xl bg-white shadow-lg p-10 text-center border border-gray-300"
      >
        <div className="mb-6">
          <img
            src="https://i.etsystatic.com/14170068/r/il/cbc75a/5414915608/il_fullxfull.5414915608_mlxy.jpg"
            alt="Ornamento"
            className="mx-auto w-40 h-auto object-contain"
          />
        </div>

        <p className="uppercase tracking-widest text-sm text-gray-700 mb-8">
          Com alegria, convidamos você para testemunhar o momento mais
          importante de nossas vidas: nossa união diante de Deus.
        </p>

        <h1 className="text-3xl md:text-4xl font-serif tracking-widest text-gray-900 mb-2">
          DIEGO RODRIGUES
        </h1>
        <p className="text-gray-700 mb-2">e</p>
        <h1 className="text-3xl md:text-4xl font-serif tracking-widest text-gray-900 mb-8">
          TAHIANARA SANTANA
        </h1>

        <p className="text-gray-800 mb-6">
          <span className="font-semibold uppercase">Sacramento do Matrimônio</span>
        </p>

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex items-center justify-center gap-2 text-gray-800">
            <Calendar className="w-5 h-5 text-gray-600" />
            <span>11 de Outubro de 2025, às 15h</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-800">
            <MapPin className="w-5 h-5 text-gray-600" />
            <span>Basílica Santuário São Francisco de Assis, Basílica Inferior</span>
          </div>
        </div>

        <p className="text-gray-600 mb-8 leading-relaxed text-sm">
          Este será um momento de oração e consagração, apenas com a cerimônia
          religiosa. <br />
          <strong>Não haverá recepção ou festa após a celebração.</strong> Pedimos,
          com carinho, que os convidados confirmem sua presença.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6 mb-10 text-sm font-medium">
          <a
            href="https://maps.app.goo.gl/zBfqFUryB1CWpDxK9"
            target="_blank"
            className="flex items-center gap-2 text-gray-700 hover:underline"
          >
            <MapPin className="w-4 h-4 text-gray-600" /> Ver Localização
          </a>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSd_Dnun-SOYtrb-DpKEBlrLIoT3icFeJslO_4iEG53WgGxp1Q/viewform?usp=preview"
            target="_blank"
            className="flex items-center gap-2 text-gray-700 hover:underline"
          >
            Confirmar Presença
          </a>
        </div>

        <div className="mt-8">
          <p className="text-gray-700 mb-2 text-sm uppercase">
            Contagem regressiva para o grande dia:
          </p>
          <motion.p
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-xl font-bold text-gray-900"
          >
            {timeLeft}
          </motion.p>
        </div>

        <div className="flex justify-center mt-8">
          <Heart className="w-6 h-6 text-gray-700 animate-pulse" />
        </div>
      </motion.div>
    </div>
  );
}

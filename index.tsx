import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Heart,
  HeartHandshake,
  Leaf,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCountdown, materials, nextStep, offer, questions } from "@/lib/quiz";
import crisisAsset from "@/assets/imagem-crise.jpg.asset.json";
import reliefAsset from "@/assets/imagem-alivio.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quiz gratuito | Educar Sem Gritar, Amar Sem Culpa — Selma Rusel" },
      {
        name: "description",
        content:
          "Responda a cinco perguntas sobre sua rotina em família e descubra o método Educar Sem Gritar, Amar Sem Culpa, de Selma Rusel.",
      },
      {
        property: "og:title",
        content: "Seu diagnóstico gratuito | Educar Sem Gritar, Amar Sem Culpa",
      },
      {
        property: "og:description",
        content:
          "Um teste rápido e acolhedor para olhar para as birras, as telas e os momentos difíceis com seu filho.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(offer.durationSeconds);
  const deadline = useRef<number | null>(null);
  const transition = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const question = questions[step - 1];
  const checkoutUrl = "https://pay.kiwify.com.br/YuPU36l";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (step > 0) heading.current?.focus({ preventScroll: true });
  }, [step]);
  useEffect(
    () => () => {
      if (transition.current) clearTimeout(transition.current);
    },
    [],
  );
  useEffect(() => {
    if (step !== 6) return;
    if (deadline.current === null) deadline.current = Date.now() + offer.durationSeconds * 1000;
    const tick = () => {
      if (deadline.current !== null)
        setRemaining(Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [step]);

  function choose(index: number) {
    if (selected !== null) return;
    const target = nextStep(step, index);
    if (target === step) return;
    setSelected(index);
    setAnswers((previous) => {
      const updated = [...previous];
      updated[step - 1] = index;
      return updated;
    });
    transition.current = setTimeout(() => {
      setStep(target);
      setSelected(null);
    }, 250);
  }

  return (
    <div>
      {step === 6 && (
        <div className="timer-band">
          <Clock3 />
          <span>
            {remaining > 0 ? (
              <>
                Diagnóstico liberado! Condição especial reservada por{" "}
                <strong>{formatCountdown(remaining)}</strong>
              </>
            ) : (
              "O tempo da condição reservada encerrou."
            )}
          </span>
        </div>
      )}
      <header className="site-header">
        <div className="brand">
          <span className="brand-symbol">
            <HeartHandshake />
          </span>
          <div>
            <div className="brand-name">
              Educar Sem Gritar,
              <br />
              Amar Sem Culpa
            </div>
            <div className="brand-author">Por Selma Rusel</div>
          </div>
        </div>
        <div className="header-note">
          <Leaf /> Um caminho com mais amor, menos culpa.
        </div>
      </header>
      <div className="progress-shell" aria-label={`Etapa ${step + 1} de 7`}>
        <div className="progress-labels">
          <span>
            {step === 0
              ? "Um primeiro passo para uma rotina mais leve"
              : step === 6
                ? "Seu diagnóstico está pronto"
                : "Seu diagnóstico gratuito"}
          </span>
          <span>{String(step + 1).padStart(2, "0")} / 07</span>
        </div>
        <div className="progress-track">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} className={`progress-segment ${index <= step ? "complete" : ""}`} />
          ))}
        </div>
      </div>
      <main>
        {step === 0 && (
          <section className="cover stage">
            <div className="cover-photo">
              <img
                src={crisisAsset.url}
                alt="Mãe cansada ao lado do filho, em um momento difícil da rotina em casa"
                fetchPriority="high"
              />
              <span className="photo-label">
                <Heart /> Você não precisa dar conta de tudo sozinha.
              </span>
            </div>
            <div className="cover-copy">
              <div className="eyebrow">
                <Clock3 /> Teste rápido de 45 segundos
              </div>
              <h1 className="cover-title">
                Por que seus <em>“nãos”</em> não funcionam na hora da birra?
              </h1>
              <p className="cover-description">
                As telas viram uma disputa. Você repete, perde a paciência e depois vem a culpa.
                Respire: isso não faz de você uma mãe ruim.
              </p>
              <Button variant="journey" onClick={() => setStep(1)}>
                Iniciar Diagnóstico Gratuito <ArrowRight />
              </Button>
              <div className="trust-line">
                <span>
                  <Clock3 /> Apenas 5 perguntas
                </span>
                <span>
                  <LockKeyhole /> Gratuito e sem cadastro
                </span>
              </div>
            </div>
          </section>
        )}
        {question && (
          <section className="question-page stage" key={step}>
            <div className="question-top">
              <Button
                variant="ghost"
                size="sm"
                className="back-button"
                disabled={selected !== null}
                onClick={() => setStep(step - 1)}
              >
                <ArrowLeft /> Voltar
              </Button>
              <span className="question-count">Pergunta {step} de 5</span>
            </div>
            <div className="eyebrow">
              <Leaf /> {question.topic}
            </div>
            <h1 className="question-title outline-none" tabIndex={-1} ref={heading}>
              {question.title}
            </h1>
            <div className="options">
              {question.options.map((option, index) => (
                <Button
                  key={option}
                  variant="quiz"
                  disabled={selected !== null}
                  data-selected={
                    selected === index || (selected === null && answers[step - 1] === index)
                  }
                  onClick={() => choose(index)}
                >
                  <span className="option-marker">
                    {selected === index ? <Check /> : String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  <ArrowRight className="option-arrow" />
                </Button>
              ))}
            </div>
            <p className="question-reassurance">
              <Heart /> Aqui não há julgamento. Só acolhimento.
            </p>
          </section>
        )}
        {step === 6 && (
          <section className="result-page stage">
            <img
              className="result-photo"
              src={reliefAsset.url}
              alt="Mãe e filho sorrindo durante um abraço carinhoso em casa"
            />
            <div className="eyebrow">
              <Sparkles /> Seu perfil
            </div>
            <h1 className="result-title outline-none" tabIndex={-1} ref={heading}>
              Amor Intenso,
              <br />
              <em>Rotina Sob Pressão.</em>
            </h1>
            <p className="result-text">
              Você ama profundamente seu filho. Mas, entre as telas, as birras e o cansaço, sua
              rotina pede mais do que amor: pede um caminho prático para os momentos difíceis.
            </p>
            <p className="result-text mt-4">
              O problema não é falta de amor. É não ter os comandos verbais certos nos{" "}
              <strong className="text-primary">primeiros 10 segundos</strong>, antes que a crise
              escale. Você pode aprender uma nova forma de agir, sem gritar e sem carregar tanta
              culpa.
            </p>
            <div className="method-section">
              <div className="eyebrow">
                <Leaf /> Um novo caminho começa aqui
              </div>
              <h2>
                Método Educar Sem Gritar,
                <br />
                Amar Sem Culpa
              </h2>
              <p className="result-text">
                Criado na vida real por Selma Rusel, da infância até a graduação em Biomedicina de
                seu filho. Um passo a passo prático com frases para os primeiros 10 segundos, para
                educar com firmeza e amor.
              </p>
              <p className="author-signature">Com carinho, Selma Rusel</p>
            </div>
            <section className="materials-section">
              <div className="eyebrow">O que você recebe</div>
              <h2>Seu guia principal em PDF</h2>
              <ul className="material-list">
                <li>
                  <Check />
                  <div>
                    <h3>{materials.emergencyCommands} Comandos Verbais de Emergência</h3>
                    <p>As frases para dizer nos primeiros 10 segundos, antes da birra escalar.</p>
                  </div>
                </li>
                <li>
                  <Check />
                  <div>
                    <h3>{materials.dailyPillars} Pilares da Blindagem Diária</h3>
                    <p>O método completo para colocar em prática na rotina da sua família.</p>
                  </div>
                </li>
                <li>
                  <Check />
                  <div>
                    <h3>Checklist Semanal dos {materials.checklistPillars} Pilares</h3>
                    <p>Um acompanhamento simples para transformar os pilares em hábitos.</p>
                  </div>
                </li>
              </ul>
            </section>
            <div className="offer-section">
              <div className="eyebrow">Sua condição especial</div>
              <p className="old-price mt-4">
                De <s>R$ {offer.original.toFixed(2).replace(".", ",")}</s> por
              </p>
              <p className="price">
                {offer.installments}x de{" "}
                <strong>R$ {offer.installmentValue.toFixed(2).replace(".", ",")}</strong>
              </p>
              <p className="cash-price">ou R$ {offer.cash.toFixed(2).replace(".", ",")} à vista</p>
              <Button variant="journey" className="pulse-cta" asChild>
                <a href={checkoutUrl}>
                  QUERO GARANTIR MEU MÉTODO AGORA <ArrowRight />
                </a>
              </Button>
              <div className="trust-line">
                <span>
                  <LockKeyhole /> Pagamento seguro
                </span>
                <span>
                  <ShieldCheck /> Garantia de {offer.guaranteeDays} dias
                </span>
              </div>
            </div>
            <div className="guarantee">
              <ShieldCheck />
              <div>
                <h3>{offer.guaranteeDays} dias para decidir, sem risco.</h3>
                <p>
                  Garantia incondicional: se o método não for para você, solicite seu dinheiro de
                  volta em até {offer.guaranteeDays} dias.
                </p>
              </div>
            </div>
            <section className="extras-section">
              <div className="eyebrow">Extras opcionais · vendidos separadamente</div>
              {materials.extras.map((extra) => (
                <div className="extra-item" key={extra.title}>
                  <h3>{extra.title}</h3>
                  <p>{extra.description}</p>
                  <span>+ R$ {extra.price.toFixed(2).replace(".", ",")}</span>
                </div>
              ))}
              <p className="offer-note">
                Os extras não estão incluídos no valor do guia principal.
              </p>
            </section>
            <Button variant="ghost" size="sm" className="back-button" onClick={() => setStep(5)}>
              <ArrowLeft /> Rever minhas respostas
            </Button>
          </section>
        )}
      </main>
      <footer className="site-footer">
        <p>Mais conexão. Menos gritos. Sem culpa.</p>
        <div>© {new Date().getFullYear()} Selma Rusel · Todos os direitos reservados.</div>
        {step === 6 && (
          <div className="mt-2">
            Este quiz é uma reflexão educativa e não substitui orientação profissional.
          </div>
        )}
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";

type Concept = "drop" | "team";

const dropTasks = [
  { title: "Квиз о Кубке", meta: "1 минута", reward: "+100", icon: "?" },
  { title: "Зайди завтра", meta: "Серия 6 дней", reward: "+40", icon: "6" },
  { title: "Сделай прогноз", meta: "До 19:00", reward: "+80", icon: "→" },
];

const players = [
  { initials: "МА", name: "М. Агеев", role: "НАП", points: 84, tone: "red" },
  { initials: "АК", name: "А. Ковалёв", role: "ПЗ", points: 62, tone: "ink" },
  { initials: "ИС", name: "И. Соколов", role: "ЗАЩ", points: 51, tone: "silver" },
];

export default function Home() {
  const [concept, setConcept] = useState<Concept>("drop");
  const [dropStep, setDropStep] = useState<"home" | "task" | "reward">("home");
  const [teamStep, setTeamStep] = useState<"home" | "draft" | "lineup">("home");
  const [pinOpen, setPinOpen] = useState(false);

  const reset = (next: Concept) => {
    setConcept(next);
    setDropStep("home");
    setTeamStep("home");
    setPinOpen(false);
  };

  return (
    <main className={`prototype ${concept}`}>
      <header className="topbar">
        <button className="brand" onClick={() => reset(concept)} aria-label="На главную">
          <span className="brand-f">F</span>
          <span>ФОНБЕТ</span>
          <i />
          <span className="cup-mark">КУБОК<br />РОССИИ</span>
        </button>
        <div className="concept-switch" aria-label="Выбор концепта">
          <button className={concept === "drop" ? "active" : ""} onClick={() => reset("drop")}>
            01 Открой дроп
          </button>
          <button className={concept === "team" ? "active" : ""} onClick={() => reset("team")}>
            02 Команда Кубка
          </button>
        </div>
        <button className="profile">
          <span className="balance">{concept === "drop" ? "720" : "340"} <small>Б</small></span>
          <span className="avatar">А</span>
        </button>
      </header>

      <div className="research-note">
        <span>Кликабельный прототип</span>
        <span>Выберите концепт в шапке</span>
      </div>

      {concept === "drop" ? (
        <DropConcept
          step={dropStep}
          onStep={setDropStep}
          pinOpen={pinOpen}
          onPin={() => setPinOpen(!pinOpen)}
        />
      ) : (
        <TeamConcept
          step={teamStep}
          onStep={setTeamStep}
          pinOpen={pinOpen}
          onPin={() => setPinOpen(!pinOpen)}
        />
      )}
    </main>
  );
}

function DropConcept({
  step,
  onStep,
  pinOpen,
  onPin,
}: {
  step: "home" | "task" | "reward";
  onStep: (step: "home" | "task" | "reward") => void;
  pinOpen: boolean;
  onPin: () => void;
}) {
  const progress = step === "reward" ? 1000 : 720;

  if (step === "task") {
    return (
      <section className="focus-screen">
        <button className="back" onClick={() => onStep("home")}>← На главную</button>
        <div className="focus-card">
          <span className="eyebrow">БЫСТРОЕ ЗАДАНИЕ · +100 БАЛЛОВ</span>
          <div className="quiz-number">01 / 03</div>
          <h1>Кто забил победный гол<br />в финале прошлого сезона?</h1>
          <div className="answers">
            {["Алексей Батраков", "Иван Сергеев", "Максим Глушенков"].map((answer, index) => (
              <button key={answer} onClick={() => index === 1 && onStep("reward")}>
                <span>0{index + 1}</span>{answer}
              </button>
            ))}
          </div>
          <p className="hint">Для прототипа выберите «Иван Сергеев»</p>
        </div>
      </section>
    );
  }

  if (step === "reward") {
    return (
      <section className="focus-screen reward-screen">
        <button className="back" onClick={() => onStep("home")}>← На главную</button>
        <div className="reward-rays" />
        <div className="focus-card reward-card">
          <span className="success-icon">✓</span>
          <span className="eyebrow">ЗАДАНИЕ ВЫПОЛНЕНО</span>
          <h1>Пак готов<br />к открытию</h1>
          <p>+100 баллов · теперь у тебя 1 000</p>
          <button className="primary" onClick={() => onStep("home")}>Открыть пак</button>
          <small>Внутри гарантированная награда</small>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="drop-hero">
        <div className="hero-copy">
          <span className="eyebrow">ФОНБЕТ × КУБОК РОССИИ</span>
          <h1>ОТКРОЙ<br /><em>ДРОП</em></h1>
          <p>Выполняй задания. Заполняй пак.<br />Забирай приз сразу.</p>
          <button className="primary" onClick={() => onStep("task")}>Заработать 280 баллов</button>
        </div>
        <div className="loot-zone">
          <div className="halo" />
          <div className="lootbox">
            <div className="loot-lid"><span>FONBET</span></div>
            <div className="loot-body">
              <span className="box-cup">КУБОК<br />РОССИИ</span>
              <b>DROP<br />01</b>
            </div>
          </div>
          <div className="progress-panel">
            <div><span>ТВОЙ ПРОГРЕСС</span><strong>{progress} / 1 000</strong></div>
            <div className="progress"><i style={{ width: `${progress / 10}%` }} /></div>
            <small>{progress === 1000 ? "Пак готов к открытию" : "Ещё одно быстрое задание"}</small>
          </div>
        </div>
        <WeeklyTicket />
      </section>

      <section className="content-section">
        <div className="section-head">
          <div><span className="eyebrow">БЛИЖЕ К НАГРАДЕ</span><h2>Выбери задание</h2></div>
          <button className="text-button">Все задания →</button>
        </div>
        <div className="task-grid">
          {dropTasks.map((task, index) => (
            <button className="task-card" key={task.title} onClick={() => index === 0 && onStep("task")}>
              <span className="task-icon">{task.icon}</span>
              <span className="task-copy"><b>{task.title}</b><small>{task.meta}</small></span>
              <strong>{task.reward} Б</strong>
              <i>→</i>
            </button>
          ))}
          <button className="task-card super" onClick={onPin}>
            <span className="task-icon">PIN</span>
            <span className="task-copy"><b>Суперзадания</b><small>{pinOpen ? "Введите PIN Фонбет" : "Ценные награды внутри"}</small></span>
            <strong>ОТКРЫТЬ</strong>
            <i>→</i>
          </button>
        </div>
        {pinOpen && <PinPanel />}
      </section>
      <Footer />
    </>
  );
}

function TeamConcept({
  step,
  onStep,
  pinOpen,
  onPin,
}: {
  step: "home" | "draft" | "lineup";
  onStep: (step: "home" | "draft" | "lineup") => void;
  pinOpen: boolean;
  onPin: () => void;
}) {
  if (step === "draft") {
    return (
      <section className="draft-screen">
        <button className="back light" onClick={() => onStep("home")}>← На главную</button>
        <div className="draft-copy">
          <span className="eyebrow">СТАРТОВЫЙ ДРАФТ · 1 ИЗ 3</span>
          <h1>Выбери первого<br />игрока команды</h1>
          <p>Карточка сразу попадёт в твой состав.</p>
        </div>
        <div className="player-choice">
          {players.map((player) => (
            <button className={`player-card ${player.tone}`} key={player.name} onClick={() => onStep("lineup")}>
              <span className="rarity">КУБОК 25/26</span>
              <span className="player-figure">{player.initials}</span>
              <span className="rating">{player.points}</span>
              <b>{player.name}</b>
              <small>{player.role} · ОСНОВА</small>
            </button>
          ))}
        </div>
        <p className="hint light-hint">Выберите любую карточку</p>
      </section>
    );
  }

  if (step === "lineup") {
    return (
      <section className="lineup-screen">
        <button className="back light" onClick={() => onStep("home")}>← На главную</button>
        <div className="lineup-copy">
          <span className="success-icon">✓</span>
          <span className="eyebrow">ПЕРВЫЙ ИГРОК В СОСТАВЕ</span>
          <h1>Команда<br />собирается</h1>
          <p>Карточка принесёт баллы, когда игрок выйдет на поле.</p>
          <button className="primary light-primary" onClick={() => onStep("home")}>Перейти к команде</button>
        </div>
        <div className="pitch">
          <div className="pitch-line center" />
          <div className="pitch-circle" />
          <div className="mini-player active">84<small>МА</small></div>
          <div className="mini-player slot one">+</div>
          <div className="mini-player slot two">+</div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="team-hero">
        <div className="team-title">
          <span className="eyebrow">ТВОЙ КУБОК НАЧИНАЕТСЯ ЗДЕСЬ</span>
          <h1>СОБЕРИ<br /><em>КОМАНДУ</em></h1>
          <p>Игроки выступают — твой состав<br />приносит баллы и награды.</p>
          <button className="primary light-primary" onClick={() => onStep("draft")}>Начать драфт · 1 минута</button>
        </div>
        <div className="team-board">
          <div className="board-head">
            <span>МОЯ КОМАНДА</span>
            <small>ТУР 01 · ДО СТАРТА 2 ДНЯ</small>
          </div>
          <div className="field">
            <div className="field-line" />
            {players.map((player, index) => (
              <div className={`squad-card p${index + 1}`} key={player.name}>
                <span>{player.points}</span>
                <b>{player.initials}</b>
                <small>{player.role}</small>
              </div>
            ))}
            <button className="empty-slot" onClick={() => onStep("draft")}>+<small>ДОБАВИТЬ</small></button>
          </div>
          <div className="board-foot"><span>3 / 7 игроков</span><strong>ПРОГНОЗ: +197 Б</strong></div>
        </div>
        <WeeklyTicket team />
      </section>

      <section className="team-content">
        <div className="next-move">
          <span className="number">01</span>
          <div><span className="eyebrow">СЛЕДУЮЩИЙ ХОД</span><h2>Закрой позицию нападающего</h2><p>Пройди быстрый драфт и получи гарантированную карточку.</p></div>
          <button className="primary" onClick={() => onStep("draft")}>Выбрать игрока</button>
        </div>
        <div className="zone-grid">
          <button className="zone training" onClick={() => onStep("draft")}>
            <span>ТРЕНИРОВОЧНАЯ ЗОНА</span><h3>Квизы, прогнозы<br />и новые игроки</h3><small>4 задания доступны</small>
          </button>
          <button className="zone pro" onClick={onPin}>
            <span>ПРОФЕССИОНАЛЬНАЯ ЛИГА</span><h3>Суперзадания<br />и особые награды</h3><small>{pinOpen ? "Введите PIN ниже" : "Открыть с PIN Фонбет"}</small>
          </button>
        </div>
        {pinOpen && <PinPanel dark />}
      </section>
      <Footer dark />
    </>
  );
}

function WeeklyTicket({ team = false }: { team?: boolean }) {
  return (
    <aside className={`weekly-ticket ${team ? "team-ticket" : ""}`}>
      <span className="ticket-tag">ЕЖЕНЕДЕЛЬНЫЙ РОЗЫГРЫШ</span>
      <strong>Финальный<br />матч в VIP-ложе</strong>
      <div className="ticket-status"><i /> Ты участвуешь</div>
      <small>Розыгрыш в воскресенье, 21:00</small>
    </aside>
  );
}

function PinPanel({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`pin-panel ${dark ? "dark" : ""}`}>
      <div><span className="eyebrow">СУПЕРРАЗДЕЛ</span><h3>Введи PIN из профиля Фонбет</h3><p>Это откроет задания с особыми наградами и даст билет в ближайший розыгрыш.</p></div>
      <div className="pin-form">
        <input aria-label="PIN Фонбет" placeholder="0000 0000" inputMode="numeric" />
        <button>Проверить PIN</button>
      </div>
    </div>
  );
}

function Footer({ dark = false }: { dark?: boolean }) {
  return (
    <footer className={dark ? "dark-footer" : ""}>
      <span>18+ · Участие доступно в разрешённых регионах</span>
      <span>Правила акции · Ответственная игра</span>
    </footer>
  );
}

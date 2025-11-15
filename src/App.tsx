import { type FC, useCallback, useMemo, useState } from "react";
import { useEntries } from "./hooks";
import Form, { ListItems } from "./components";

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

const PasswordManager: FC = () => {
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);

  const { entries, addEntry, deleteEntry, status, loading, setStatus } =
    useEntries();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;

    return entries.filter((e) => e.service.toLowerCase().includes(q));
  }, [entries, query]);

  const handleCopy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setStatus("Скопировано");
        setTimeout(() => setStatus(null), 2000);
      } catch {
        setStatus("Ошибка копирования");
      }
    },
    [setStatus]
  );

  return (
    <div>
      <header>
        <h1>Password Manager</h1>
        <button onClick={() => setShowModal(true)}>Добавить пароль</button>
      </header>

      <input
        placeholder="Поиск..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.length === 0 ? (
        <div>Нет сохранённых паролей</div>
      ) : (
        <ListItems
          filtered={filtered}
          handleDelete={deleteEntry}
          handleCopy={handleCopy}
        />
      )}

      {status && <div>{status}</div>}

      {showModal && (
        <div>
          <div onClick={() => setShowModal(false)} />
          <div>
            <h2>Добавить пароль</h2>
            <Form
              loading={loading}
              onSubmit={(data) =>
                addEntry({
                  ...data,
                  id: uid(),
                  createdAt: new Date().toISOString(),
                })
              }
              setShowModal={setShowModal}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordManager;

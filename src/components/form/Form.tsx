import { memo, useCallback, useState, type FC } from "react";
import { useForm } from "react-hook-form";
import type { FormValues, FormProps } from "./interface";
import createCheckBoxConfig, { generatePasswordRaw } from "./utils";
import CheckBox from "./components";

const Form: FC<FormProps> = memo(({ loading, onSubmit, setShowModal }) => {
  const { register, handleSubmit, setValue } = useForm<FormValues>();

  const [options, setOptions] = useState({
    length: 12,
    customMode: false,
    customChars: "",

    useLetters: true,
    useDigits: true,
    useSymbols: true,

    upper: true,
    lower: true,
  });

  const update = useCallback(
    (key: keyof typeof options, value: any) =>
      setOptions((prev) => ({ ...prev, [key]: value })),
    []
  );

  const generatePassword = useCallback(() => {
    const pass = generatePasswordRaw(options);

    if (!pass) {
      alert("Нет выбранных символов");
      return;
    }

    setValue("password", pass);
  }, [options, setValue]);

  const checkBoxConfig = createCheckBoxConfig(options);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Сервис</label>
      <input {...register("service", { required: true })} />

      <label>Пароль</label>
      <div style={{ display: "flex", gap: 8 }}>
        <input {...register("password", { required: true })} />
        <button type="button" onClick={generatePassword}>
          🔄
        </button>
      </div>

      <div>
        <strong>Настройки генерации</strong>

        <div>
          <label>Длина:</label>
          <input
            type="number"
            min={4}
            max={64}
            value={options.length}
            onChange={(e) => update("length", Number(e.target.value))}
          />
        </div>

        {options.customMode && (
          <textarea
            placeholder="Ваши символы..."
            value={options.customChars}
            onChange={(e) => update("customChars", e.target.value)}
            style={{ width: "100%", marginTop: 6 }}
          />
        )}

        {/* Чекбоксы через iteration */}
        <div>
          {checkBoxConfig.map(({ key, label, hidden }) =>
            hidden ? null : (
              <CheckBox
                key={key}
                label={label}
                checked={options[key]}
                onChange={(v) => update(key, v)}
              />
            )
          )}
        </div>
      </div>

      <div>
        <button type="button" onClick={() => setShowModal(false)}>
          Отмена
        </button>
        <button type="submit" disabled={loading}>
          {loading ? "..." : "Сохранить"}
        </button>
      </div>
    </form>
  );
});

export default Form;

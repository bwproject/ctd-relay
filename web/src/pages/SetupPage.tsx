import { useState, type FormEvent } from 'react';
import { api } from '../api';
import { AuthLayout } from '../components/AuthLayout';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { TextInput } from '../components/TextInput';
import { MIN_PASSWORD, useAuth } from '../state/auth';
import { isApiError, setupErrorMessage } from '../state/errors';

interface Errors {
  setupCode?: string;
  username?: string;
  password?: string;
  confirm?: string;
}

export function validateSetup(v: { setupCode: string; username: string; password: string; confirm: string }): Errors {
  const errors: Errors = {};
  if (!v.setupCode.trim()) errors.setupCode = 'Введите код настройки из журнала контейнера.';
  if (!v.username.trim()) errors.username = 'Выберите имя пользователя.';
  if (v.password.length < MIN_PASSWORD) errors.password = `Используйте не менее ${MIN_PASSWORD} символов.`;
  if (v.confirm !== v.password) errors.confirm = 'Пароли не совпадают.';
  return errors;
}

export default function SetupPage() {
  const { signedIn, retry } = useAuth();
  const [setupCode, setSetupCode] = useState('');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [error, setError] = useState<string | null>(null);
  const [alreadySetUp, setAlreadySetUp] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const v = validateSetup({ setupCode, username, password, confirm });
    setErrors(v);
    setError(null);
    if (Object.keys(v).length > 0) return;
    setBusy(true);
    try {
      const me = await api.setup({ setupCode: setupCode.trim(), username: username.trim(), password });
      signedIn(me);
    } catch (err) {
      setAlreadySetUp(isApiError(err, 409));
      setError(setupErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Создание учётной записи администратора" subtitle="Первоначальная настройка">
      <form className="stack" onSubmit={(e) => void submit(e)} noValidate>
        <div className="stack-sm">
          <p className="muted small">
            Чтобы подтвердить, что сервер принадлежит вам, введите одноразовый <strong>код настройки</strong> из журнала контейнера.
          </p>
          <ol className="auth-steps">
            <li>
              TrueNAS: <strong>Приложения → CTD Relay → Журналы</strong>. Docker: <code>docker compose logs</code> (или <code>docker logs &lt;container&gt;</code>).
            </li>
            <li>
              Найдите строку <code>Setup code: XXXX-XXXX-XXXX</code>. При каждом перезапуске приложения выводится новый код.
            </li>
          </ol>
        </div>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
            {alreadySetUp && (
              <div style={{ marginTop: 8 }}>
                <Button size="sm" onClick={retry}>
                  Go to sign in
                </Button>
              </div>
            )}
          </div>
        )}
        <Field label="Код настройки" error={errors.setupCode} required>
          <TextInput
            className="code-input"
            autoComplete="off"
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            placeholder="XXXX-XXXX-XXXX"
            autoFocus
            value={setupCode}
            onValueChange={setSetupCode}
          />
        </Field>
        <Field label="Имя администратора" error={errors.username} required>
          <TextInput
            name="username"
            autoComplete="username"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            value={username}
            onValueChange={setUsername}
          />
        </Field>
        <Field label="Password" error={errors.password} help={`Не менее ${MIN_PASSWORD} символов. Лучше использовать длинную парольную фразу.`} required>
          <TextInput type="password" name="new-password" autoComplete="new-password" value={password} onValueChange={setPassword} />
        </Field>
        <Field label="Повторите пароль" error={errors.confirm} required>
          <TextInput type="password" name="confirm-password" autoComplete="new-password" value={confirm} onValueChange={setConfirm} />
        </Field>
        <Button type="submit" variant="primary" size="lg" block loading={busy}>
          Create admin account
        </Button>
      </form>
    </AuthLayout>
  );
}

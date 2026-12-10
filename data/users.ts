// Usuários públicos de teste, exibidos na própria tela de login do SauceDemo.
// Escolha a massa com a variável de ambiente TEST_USER (padrão: standard).

export type User = { username: string; password: string };

const PASSWORD = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  locked: { username: 'locked_out_user', password: PASSWORD },
  problem: { username: 'problem_user', password: PASSWORD },
  performance: { username: 'performance_glitch_user', password: PASSWORD },
} satisfies Record<string, User>;

export type UserKey = keyof typeof users;

export function currentUser(): User {
  const key = (process.env.TEST_USER ?? 'standard') as UserKey;
  const user = users[key];
  if (!user) {
    throw new Error(`TEST_USER inválido: "${key}". Opções: ${Object.keys(users).join(', ')}`);
  }
  return user;
}

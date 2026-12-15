"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export type AuthState = { error: string | null; message?: string | null };
export type AccountState = { error: string | null; message: string | null };

function readName(value: FormDataEntryValue | null) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

function readEmail(value: FormDataEntryValue | null) {
  return String(value ?? "").trim().toLowerCase();
}

function authErrorMessage(error: unknown, fallback: string) {
  if (error instanceof APIError) return error.message || fallback;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

export async function cadastrarMembro(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const name = readName(formData.get("name"));
  const email = readEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (name.length < 2 || name.length > 120) {
    return { error: "Informe seu nome com pelo menos 2 letras." };
  }
  if (!email.includes("@") || email.length > 254) {
    return { error: "Informe um e-mail válido." };
  }
  if (password.length < 8) {
    return { error: "A senha precisa ter pelo menos 8 caracteres." };
  }
  if (password !== confirm) {
    return { error: "As senhas não coincidem." };
  }

  try {
    await auth.api.signUpEmail({
      body: { name, email, password },
      headers: await headers(),
    });
  } catch (error) {
    const message = authErrorMessage(error, "").toLowerCase();
    if (
      message.includes("already") ||
      message.includes("exists") ||
      message.includes("registered")
    ) {
      return { error: "Já existe uma conta com esse e-mail. Entre com a senha." };
    }
    return {
      error: authErrorMessage(
        error,
        "Não foi possível criar a conta. Tente outro e-mail.",
      ),
    };
  }

  if (process.env.RESEND_API_KEY) {
    redirect(`/membros/verificar-email?email=${encodeURIComponent(email)}`);
  }

  // Sem Resend: já entra após o cadastro.
  try {
    await auth.api.signInEmail({
      body: { email, password },
      headers: await headers(),
    });
  } catch {
    redirect("/membros/login");
  }
  redirect("/membros");
}

export async function loginMembro(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = readEmail(formData.get("email"));
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Informe e-mail e senha." };

  try {
    await auth.api.signInEmail({
      body: { email, password },
      headers: await headers(),
    });
  } catch (error) {
    const message = authErrorMessage(error, "").toLowerCase();
    if (message.includes("verif")) {
      redirect(`/membros/verificar-email?email=${encodeURIComponent(email)}`);
    }
    return { error: "E-mail ou senha incorretos." };
  }

  redirect("/membros");
}

export async function reenviarVerificacao(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = readEmail(formData.get("email"));
  if (!email) return { error: "Informe o e-mail da conta." };
  try {
    await auth.api.sendVerificationEmail({
      body: {
        email,
        callbackURL: "/membros",
      },
      headers: await headers(),
    });
  } catch {
    return {
      error: "Não foi possível reenviar agora. Tente de novo em instantes.",
    };
  }
  return {
    error: null,
    message: "Se a conta existir, enviamos um novo link de confirmação.",
  };
}

export async function atualizarEmailConta(
  _prev: AccountState,
  formData: FormData,
): Promise<AccountState> {
  return {
    error: "Troca de e-mail ainda não está disponível nesta versão.",
    message: null,
  };
}

export async function atualizarSenhaConta(
  _prev: AccountState,
  formData: FormData,
): Promise<AccountState> {
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");
  if (next.length < 8) {
    return { error: "A nova senha precisa ter pelo menos 8 caracteres.", message: null };
  }
  if (next !== confirm) {
    return { error: "As senhas não coincidem.", message: null };
  }
  try {
    await auth.api.changePassword({
      body: {
        currentPassword: current,
        newPassword: next,
        revokeOtherSessions: true,
      },
      headers: await headers(),
    });
  } catch {
    return { error: "Não foi possível alterar a senha. Confira a senha atual.", message: null };
  }
  return { error: null, message: "Senha atualizada." };
}

export async function logoutMembro() {
  try {
    await auth.api.signOut({ headers: await headers() });
  } catch {
    // ignore
  }
  redirect("/membros/login");
}

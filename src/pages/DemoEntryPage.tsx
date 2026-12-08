import React from 'react';
import { ProfileAccessFlow } from '@/components/auth/ProfileAccessFlow';

/**
 * Tela /entrar e /demo:
 * Fluxo interativo pré-login ("Quem está acessando o Guardian Prompt?")
 * com transições suaves para Aluno (Zero PII), Professor e Direção Escolar.
 */
export const DemoEntryPage: React.FC = () => {
  return <ProfileAccessFlow />;
};

export default DemoEntryPage;

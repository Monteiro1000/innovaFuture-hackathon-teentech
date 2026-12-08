import { describe, it, expect } from 'vitest';
import {
  validateStudentNickname,
  purifyPromptLocally,
} from '../localPrivacyFilter';

describe('Filtro Local de Privacidade (Privacy by Design — LGPD)', () => {
  describe('validateStudentNickname', () => {
    it('aceita apelidos criativos seguros', () => {
      expect(validateStudentNickname('CyberFalcao99').valido).toBe(true);
      expect(validateStudentNickname('GuardiaoPixel').valido).toBe(true);
      expect(validateStudentNickname('LinceCiano07').valido).toBe(true);
    });

    it('bloqueia padrão de e-mail com alerta educativo', () => {
      const res = validateStudentNickname('maria@escola.com.br');
      expect(res.valido).toBe(false);
      expect(res.motivo).toBe('email');
      expect(res.sugestoes.length).toBeGreaterThan(0);
    });

    it('bloqueia padrão de CPF ou telefone', () => {
      expect(validateStudentNickname('123.456.789-00').motivo).toBe(
        'documento_ou_telefone'
      );
      expect(validateStudentNickname('(11) 99876-5432').motivo).toBe(
        'documento_ou_telefone'
      );
    });

    it('bloqueia nome composto provável', () => {
      const res = validateStudentNickname('Maria Souza');
      expect(res.valido).toBe(false);
      expect(res.motivo).toBe('nome_real');
    });
  });

  describe('purifyPromptLocally', () => {
    it('intercepta e mascara CPF, telefone, e-mail, endereço, nome próprio e escola', () => {
      const promptComPII =
        'Oi, meu nome é Maria Souza, CPF 123.456.789-00, estudo na Escola Central na Rua das Flores 120, e-mail maria@exemplo.com, telefone (11) 99876-5432. Me ajude a estudar o Ciclo da Água!';

      const resultado = purifyPromptLocally(promptComPII);

      expect(resultado.possuiDadosSensiveis).toBe(true);
      expect(resultado.categoriasUnicas).toEqual(
        expect.arrayContaining([
          'cpf',
          'email',
          'telefone',
          'nome',
          'escola',
          'endereco',
        ])
      );
      expect(resultado.promptPurificado).toContain('[CPF REMOVIDO]');
      expect(resultado.promptPurificado).toContain('[E-MAIL REMOVIDO]');
      expect(resultado.promptPurificado).toContain('[TELEFONE REMOVIDO]');
      expect(resultado.promptPurificado).toContain('[NOME REMOVIDO]');
      expect(resultado.promptPurificado).toContain('[ESCOLA REMOVIDA]');
      expect(resultado.promptPurificado).toContain('[ENDEREÇO REMOVIDO]');
      expect(resultado.promptPurificado).not.toContain('123.456.789-00');
      expect(resultado.promptPurificado).not.toContain('maria@exemplo.com');
    });

    it('não altera prompts já seguros', () => {
      const promptSeguro =
        'Sou estudante e quero um roteiro de tópicos para pesquisar sobre o Ciclo da Água.';
      const resultado = purifyPromptLocally(promptSeguro);
      expect(resultado.possuiDadosSensiveis).toBe(false);
      expect(resultado.itensInterceptados).toHaveLength(0);
    });
  });
});

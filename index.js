/**
 * Remove todos os caracteres que não são números.
 * @param {string} value
 * @returns {string}
 */
function sanitizeDigits(value) {
  return String(value).replace(/\D/g, '');
}

/**
 * Valida um número de CPF brasileiro.
 * @param {string} cpf
 * @returns {boolean}
 */
function isValidCPF(cpf) {
  const cleanCPF = sanitizeDigits(cpf);

  if (cleanCPF.length !== 11 || /^(\d)\1+$/.test(cleanCPF)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let firstDigit = 11 - (sum % 11);
  if (firstDigit >= 10) firstDigit = 0;
  if (firstDigit !== parseInt(cleanCPF.charAt(9))) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  let secondDigit = 11 - (sum % 11);
  if (secondDigit >= 10) secondDigit = 0;

  return secondDigit === parseInt(cleanCPF.charAt(10));
}

/**
 * Formata uma string numérica para o padrão de CPF (000.000.000-00).
 * @param {string} cpf
 * @returns {string}
 */
function formatCPF(cpf) {
  const cleanCPF = sanitizeDigits(cpf);
  if (cleanCPF.length !== 11) return cpf;
  return cleanCPF.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

/**
 * Formata uma string numérica para o padrão de CEP (00000-000).
 * @param {string} cep
 * @returns {string}
 */
function formatCEP(cep) {
  const cleanCEP = sanitizeDigits(cep);
  if (cleanCEP.length !== 8) return cep;
  return cleanCEP.replace(/(\d{5})(\d{3})/, '$1-$2');
}

module.exports = {
  sanitizeDigits,
  isValidCPF,
  formatCPF,
  formatCEP,
};

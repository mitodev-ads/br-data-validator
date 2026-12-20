# 🇧🇷 br-data-validator

Biblioteca open-source leve, rápida e sem dependências externas para validação, sanitização e formatação de dados e documentos brasileiros (CPF, CNPJ, CEP e Telefone).

## 🚀 Objetivo do Projeto

Oferecer uma solução unificada e fácil de usar para aplicações web modernas, evitando que desenvolvedores precisem instalar múltiplos pacotes pesados ou reescrever expressões regulares propensas a erros.

## ✨ Funcionalidades (v0.1.0)

- [x] Sanitização de strings (remoção de caracteres não numéricos)
- [x] Validação matemática de CPF (dígitos verificadores)
- [x] Formatação padrão de CPF (`000.000.000-00`)
- [x] Formatação padrão de CEP (`00000-000`)
- [ ] Validação de CNPJ (em breve)
- [ ] Validação de chaves PIX (em breve)

## 📦 Como usar

```javascript
const { isValidCPF, formatCPF, formatCEP } = require('./index');

console.log(isValidCPF('123.456.789-00')); // false
console.log(formatCPF('12345678900'));     // '123.456.789-00'
console.log(formatCEP('53000000'));        // '53000-000'
```

## 🤝 Como contribuir

Contribuições são muito bem-vindas! Sinta-se à vontade para abrir uma *Issue* relatando bugs ou enviar um *Pull Request* com melhorias e novos validadores.

## 📄 Licença

Este projeto está sob a licença MIT.



// Third Party Module

const generator = require("generate-password");

const password = generator.generate({
  length: 6,
  numbers: false,
  uppercase: false
});

// 'uEyMTw32v9'
console.log(password);
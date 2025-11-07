describe('Teste de Login', () => {
    beforeEach(() => {
      cy.visit('http://127.0.0.1:5500/public/')
    });
  
    it('deve logar com sucesso com credenciais corretas', () => {
      cy.get('#email').type('teste@exemplo.com');
      cy.get('#password').type('123456');
      cy.get('button[type="submit"]').click();
      cy.contains('Login realizado com sucesso!').should('be.visible');
    });
  
    it('deve mostrar erro com credenciais erradas', () => {
      cy.get('#email').type('errado@exemplo.com');
      cy.get('#password').type('senhaerrada');
      cy.get('button[type="submit"]').click();
      cy.contains('Credenciais inválidas.').should('be.visible');
    });
  });
  
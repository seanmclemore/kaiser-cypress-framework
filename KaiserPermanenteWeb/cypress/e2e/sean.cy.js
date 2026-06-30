describe('template spec', () => {
    it('login test', () => {
      cy.visit('/')
    })
  })

  it('test some other domain', { baseUrl: 'https://example.com'}, () => {
    cy.visit('/home')
    // will go to https://other.com/home
  })
  
  describe('template spec2', () => {
    it('login test', () => {
      cy.visit('https://example.com')
    })
  })
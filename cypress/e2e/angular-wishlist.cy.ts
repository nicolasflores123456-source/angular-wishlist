describe('Pruebas funcionales de Angular Wishlist', () => {

  const destinos = [
    {
      nombre: 'Madrid',
      imagenUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600',
      votes: 0,
      servicios: []
    },
    {
      nombre: 'Barcelona',
      imagenUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600',
      votes: 0,
      servicios: []
    },
    {
      nombre: 'Lima',
      imagenUrl: 'https://images.unsplash.com/photo-1531968455001-5c5272a41129?w=600',
      votes: 0,
      servicios: []
    }
  ];

  beforeEach(() => {

    cy.intercept('GET', '**/my', {
      statusCode: 200,
      body: destinos
    }).as('obtenerDestinos');

    cy.visit('/home');

    cy.wait('@obtenerDestinos');

  });

  it('Prueba 1: debe cargar correctamente la aplicación', () => {

    cy.url().should('include', '/home');

    cy.contains('Angular Wish List').should('be.visible');

  });

  it('Prueba 2: debe mostrar los destinos recibidos desde la API', () => {

    cy.contains('Posición 1: Madrid').should('be.visible');

    cy.contains('Barcelona').should('be.visible');

    cy.contains('Lima').should('be.visible');

  });

  it('Prueba 3: debe registrar los clics de votación', () => {

    cy.contains('Seguimiento de clics del usuario')
      .should('be.visible');

    cy.get('[data-trackear-tags="votacion positivo"]')
      .first()
      .click();

    cy.contains('Seguimiento de clics del usuario')
      .parent()
      .should('contain.text', 'positivo');

  });

});

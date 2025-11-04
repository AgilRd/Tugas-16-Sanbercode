describe('Fitur Login ', () => {

  // 1. Login dengan Usernam dan Password valid
  it('Pengujian Login dengan Username dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');

    cy.intercept('POST', 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate').as('signin');

    cy.get('button[type="submit"]').click();
    cy.wait('@signin');
    cy.get('.oxd-topbar-header-breadcrumb').should('be.visible');
  });

  // 2. Login dengan Username dan Password  tidak valid
  it('Pengujian Login dengan Username dan Password tidak valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').type('Adminn');
    cy.get('input[name="password"]').type('admin12345');

    cy.intercept('POST', 'web/index.php/auth/validate').as('invalidUnamePass');

    cy.get('button[type="submit"]').click();
    cy.wait('@invalidUnamePass');
  });

  
  // 3. Login dengan Username valid dan Password tidak valid
  it('Pengujian Login dengan Username valid dan Password tidak valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin111');

    cy.intercept('POST', 'web/index.php/auth/validate').as('invalidPass');

    cy.get('button[type="submit"]').click();
    cy.wait('@invalidPass');
  });
  

  // 4. Login dengan Username tidak valid dan Password valid
  it('Pengujian Login dengan Username tidak valid dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('New Admin');
    cy.get('input[name="password"]').type('admin123');

    cy.intercept('POST', 'web/index.php/auth/validate').as('invalidUname');

    cy.get('button[type="submit"]').click();
    cy.wait('@invalidUname');
  });

  // 5. Login dengan Username kosong dan Password valid
  it('Pengujian Login dengan Username kosong dan Password valid', () => {

    // Pada kasus dimana Username kosong, intercept harus berada paling awal sebelum mengeksekusi yang lain agar prosesnya berhasil
    cy.intercept('GET', '/web/index.php/auth/login').as('jsLoad');

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').type('{enter}');

    cy.get('input[name="password"]').type('admin123');

    cy.get('button[type="submit"]').click();  

    cy.wait('@jsLoad').its('response.statusCode').should('eq',200);

    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain','Required'); 
  });

  
  // 6. Login dengan Username valid dan Password kosong
  it('Pengujian Login dengan Username valid dan Password kosong', () => {

    // Pada kasus dimana Password kosong, intercept harus berada paling awal sebelum mengeksekusi yang lain agar prosesnya berhasil
    cy.intercept('GET', '/web/index.php/auth/login').as('emptyPass');

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('{enter}');

    cy.get('button[type="submit"]').click();

    cy.wait('@emptyPass').its('response.statusCode').should('eq', 200);

    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain','Required'); 

  });


  //7. Login dengan Username kosong dan Password kosong
  it('Pengujian Login dengan Username kosong dan Password kosong', () => {

    // Pada kasus dimana Username dan password kosong, intercept harus berada paling awal sebelum mengeksekusi yang lain agar prosesnya berhasil
    cy.intercept('GET', '/web/index.php/auth/login').as('bothEmpty');

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('{enter}');
    cy.get('input[name="password"]').type('{enter}');
    cy.get('button[type="submit"]').click();

    cy.wait('@bothEmpty').its('response.statusCode').should('eq', 200);
    cy.get('.oxd-input-field-error-message').should('be.visible').and('contain','Required'); 
  });

  //8. Pengujian Login dengan Username teks + karakter khusus dan Password valid
  it('Pengujian Login dengan Username teks + karakter khusus dan Password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admi!@#$');
    cy.get('input[name="password"]').type('admin123');

    cy.intercept('POST', '/web/index.php/auth/validate').as('specialCharUname');

    cy.get('button[type="submit"]').click();
    cy.wait('@specialCharUname')
  });

  // 9. Pengujian Login dengan Username valid dan Password gabungan teks, angka, dan karakter khusus
  it('Pengujian Login dengan Username valid dan Password gabungan teks, angka, dan karakter khusus', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  ');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123!@#');

    cy.intercept('POST', 'web/index.php/auth/validate').as('specialCharPass');

    cy.get('button[type="submit"]').click();
    cy.wait('@specialCharPass');
  });

});
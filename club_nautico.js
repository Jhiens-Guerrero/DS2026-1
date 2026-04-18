// Manejo del Scroll del Navbar
document.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled', 'navbar-light');
        nav.classList.remove('navbar-dark');
    } else {
        nav.classList.remove('scrolled', 'navbar-light');
        nav.classList.add('navbar-dark');
    }
});

// Verificar si hay una sesión activa al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    checkSession();
});

// Función para verificar el estado de la sesión
function checkSession() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    
    if (loggedInUser) {
        // Usuario ha iniciado sesión
        const userData = JSON.parse(loggedInUser);
        
        // Mostrar ícono de usuario
        document.getElementById('userIconContainer').style.display = 'block';
        
        // Mostrar nombre del usuario en el dropdown
        document.getElementById('userNameDisplay').textContent = userData.nombre;
        
        // Ocultar botón de Iniciar Sesión
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.style.display = 'none';
        }
        
        // Asegurar que el botón "QUIERO SER SOCIO" se mantenga visible
        const memberBtn = document.getElementById('memberBtn');
        if (memberBtn) {
            memberBtn.style.display = 'inline-block';
        }
    } else {
        // Usuario no ha iniciado sesión
        document.getElementById('userIconContainer').style.display = 'none';
        
        // Mostrar botón de Iniciar Sesión
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn) {
            loginBtn.style.display = 'inline-block';
        }
        
        // Asegurar que el botón "QUIERO SER SOCIO" se mantenga visible
        const memberBtn = document.getElementById('memberBtn');
        if (memberBtn) {
            memberBtn.style.display = 'inline-block';
        }
    }
}

// Función para iniciar sesión
function loginUser(email, nombre) {
    const userData = {
        email: email,
        nombre: nombre
    };
    localStorage.setItem('loggedInUser', JSON.stringify(userData));
    checkSession();
}

// Función para cerrar sesión
function logoutUser() {
    localStorage.removeItem('loggedInUser');
    checkSession();
    
    // Mostrar mensaje de confirmación
    alert('Has cerrado sesión exitosamente.');
}

// Manejo de Inicio de Sesión (US-Login)
document.getElementById('form-login').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    // Extraer nombre del email o usar un valor por defecto
    const nombre = email.split('@')[0] || 'Usuario';
    
    loginUser(email, nombre);
    
    alert('Inicio de sesión exitoso. ¡Bienvenido ' + nombre + '!');
    
    // Cerrar modal de Login
    const modalElt = document.getElementById('modalLogin');
    const modal = bootstrap.Modal.getInstance(modalElt);
    modal.hide();
    this.reset();
});

// Enlace desde Login a Registro (Crear Cuenta)
document.getElementById('link-registro').addEventListener('click', function(e) {
    e.preventDefault();
    
    // 1. Cerrar el modal de Login
    const modalLoginElt = document.getElementById('modalLogin');
    const modalLogin = bootstrap.Modal.getInstance(modalLoginElt);
    modalLogin.hide();

    // 2. Abrir automáticamente el modal de Registro
    const modalRegistroElt = document.getElementById('modalRegistro');
    const modalRegistro = new bootstrap.Modal(modalRegistroElt);
    
    setTimeout(() => {
        modalRegistro.show();
    }, 500); // Pequeño delay para suavizar la transición
});

// Manejo de Registro (US-A1: Crear Cuenta)
document.getElementById('form-registro').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('reg-nombre').value;
    const email = document.getElementById('reg-email').value;
    
    alert(`¡Registro Exitoso! Tu cuenta ha sido creada, ${nombre}. Ahora puedes iniciar sesión.`);
    
    // Cerrar modal de Registro
    const modalElt = document.getElementById('modalRegistro');
    const modal = bootstrap.Modal.getInstance(modalElt);
    modal.hide();
    
    // Abrir modal de login automáticamente después del registro
    const modalLoginElt = document.getElementById('modalLogin');
    const modalLogin = new bootstrap.Modal(modalLoginElt);
    setTimeout(() => {
        modalLogin.show();
    }, 500);
    
    this.reset();
});

// US-E1: Manejo de Admisión Final (Mensaje: Solicitud enviada)
document.getElementById('form-admision').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Mostramos la confirmación final pedida
    alert("Solicitud enviada");
    
    // Cerrar modal de Admisión
    const modalElt = document.getElementById('modalAdmision');
    const modal = bootstrap.Modal.getInstance(modalElt);
    modal.hide();
    this.reset();
});

// Manejo de Cierre de Sesión
document.getElementById('logoutBtn').addEventListener('click', function(e) {
    e.preventDefault();
    logoutUser();
});
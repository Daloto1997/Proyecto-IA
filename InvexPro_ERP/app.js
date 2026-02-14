/**
 * NEXUS STREAM ERP - FULL LOGIC REBORN
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DE APERTURA/CIERRE DE MODAL DE REGISTRO ---
    const regModal = document.getElementById('register-modal');
    const btnShowReg = document.getElementById('btn-show-register');
    const btnHideReg = document.getElementById('btn-hide-register');

    if (btnShowReg) {
        btnShowReg.onclick = (e) => {
            e.preventDefault(); // Evita cualquier salto de página
            regModal.classList.remove('hidden');
            console.log("Abriendo modal de registro...");
        };
    }

    if (btnHideReg) {
        btnHideReg.onclick = () => {
            regModal.classList.add('hidden');
        };
    }

    // --- LÓGICA DE PROCESAMIENTO DE REGISTRO ---
    const regForm = document.getElementById('register-form');
    if (regForm) {
        regForm.onsubmit = (e) => {
            e.preventDefault();
            
            const pass = document.getElementById('reg-pass').value;
            const confirm = document.getElementById('reg-confirm').value;

            if (pass !== confirm) {
                alert("Las contraseñas no coinciden.");
                return;
            }

            const newUser = {
                fullName: document.getElementById('reg-name').value,
                phone: document.getElementById('reg-phone').value,
                username: document.getElementById('reg-user').value,
                password: pass,
                role: document.getElementById('reg-role').value
            };

            try {
                manager.registerUser(newUser);
                alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
                regModal.classList.add('hidden');
                regForm.reset(); // Limpia los campos
            } catch (err) {
                alert(err.message);
            }
        };
    }

    // (Aquí sigue tu lógica de login y el resto de la app...)
});
// --- 1. PERSISTENCIA ---
const Storage = {
    save: (key, data) => localStorage.setItem(key, JSON.stringify(data)),
    load: (key) => JSON.parse(localStorage.getItem(key)) || []
};

// --- 2. MODELOS ---
class Product {
    constructor(ref, name, category, photo, stock = 0) {
        this.ref = ref;
        this.name = name;
        this.category = category;
        this.photo = photo || 'https://via.placeholder.com/150';
        this.stock = Number(stock);
    }
}

// --- 3. GESTOR DE NEGOCIO ---
class InventoryManager {
    constructor() {
        this.refreshData();
    }

    refreshData() {
        this.users = Storage.load('nexus_users');
        this.products = Storage.load('nexus_products');
        this.movements = Storage.load('nexus_movements');
        this.session = JSON.parse(sessionStorage.getItem('nexus_session'));
    }

    login(user, pass) {
        const found = this.users.find(u => u.username === user && u.password === pass);
        if (!found) throw new Error("Credenciales inválidas");
        this.session = found;
        sessionStorage.setItem('nexus_session', JSON.stringify(found));
        return found;
    }

    saveProduct(pData) {
        const index = this.products.findIndex(p => p.ref === pData.ref);
        if (index > -1) {
            this.products[index] = { ...this.products[index], ...pData };
        } else {
            this.products.push(new Product(pData.ref, pData.name, pData.category, pData.photo));
        }
        Storage.save('nexus_products', this.products);
    }

    registerUser(userData) {
        const exists = this.users.find(u => u.username === userData.username);
        if (exists) throw new Error("El usuario ya existe");
        
        this.users.push({
            fullName: userData.fullName,
            phone: userData.phone,
            username: userData.username,
            password: userData.password,
            role: userData.role
        });
        Storage.save('nexus_users', this.users);
    }

    deleteProduct(ref) {
        this.products = this.products.filter(p => p.ref !== ref);
        Storage.save('nexus_products', this.products);
    }

    addMovement(ref, qty, type) {
        const p = this.products.find(prod => prod.ref === ref);
        if (!p) return;
        if (type === 'OUT' && p.stock < qty) throw new Error("Stock insuficiente");

        p.stock = (type === 'IN') ? p.stock + qty : p.stock - qty;
        this.movements.push({
            ref, type, qty, date: new Date().toLocaleString(), user: this.session.username
        });

        Storage.save('nexus_products', this.products);
        Storage.save('nexus_movements', this.movements);
    }

    // --- MÉTODOS DE CONTROL DE PERMISOS ---
    isAdmin() {
        return this.session?.role === 'ADMIN';
    }

    isEmployee() {
        return this.session?.role === 'EMPLOYEE';
    }

    canEditProducts() {
        return this.isAdmin();
    }

    canDeleteProducts() {
        return this.isAdmin();
    }

    canViewStats() {
        return this.isAdmin();
    }

    canViewMovements() {
        return true; // Ambos roles pueden verlo
    }

    canRegistrarMovimientos() {
        return true; // Ambos roles pueden registrar movimientos
    }
}

const manager = new InventoryManager();

// --- 4. CONTROLADOR DE VISTAS (ASIGNADO A WINDOW PARA SER GLOBAL) ---
window.viewController = {
    show(view) {
        console.log("Cambiando a vista:", view);
        const area = document.getElementById('content-area');
        const title = document.getElementById('view-title');
        if (!area) return;

        // Limpiar área
        area.innerHTML = "";

        // Control de permisos para estadísticas
        if (view === 'stats' && !manager.isAdmin()) {
            area.innerHTML = '<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"><strong>Acceso Denegado:</strong> Solo administradores pueden ver estadísticas.</div>';
            title.innerText = "Acceso Denegado";
            return;
        }

        switch(view) {
            case 'inventory':
                title.innerText = "Control de Existencias";
                this.renderInventory(area);
                break;
            case 'products':
                title.innerText = "Catálogo Maestro";
                this.renderProducts(area);
                break;
            case 'movements':
                title.innerText = "Historial de Movimientos";
                this.renderMovements(area);
                break;
            case 'stats':
                title.innerText = "Analíticas del Sistema";
                this.renderStats(area);
                break;
        }
    },

    renderInventory(area) {
        area.innerHTML = `
            <div class="bg-white rounded-xl shadow-sm border overflow-x-auto">
                <table class="erp-table w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="p-4 text-left">Referencia</th>
                            <th class="p-4 text-left">Producto</th>
                            <th class="p-4 text-left">Stock</th>
                            <th class="p-4 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${manager.products.map(p => `
                            <tr class="border-t">
                                <td class="p-4 font-mono">${p.ref}</td>
                                <td class="p-4 font-bold">${p.name}</td>
                                <td class="p-4 text-indigo-600 font-bold">${p.stock}</td>
                                <td class="p-4">
                                    <button onclick="viewController.openStockModal('${p.ref}')" class="bg-indigo-600 text-white px-3 py-1 rounded text-xs">AJUSTAR</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    renderProducts(area) {
        const isAdmin = manager.isAdmin();
        const newProductBtn = isAdmin ? `<button onclick="viewController.openEditModal()" class="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold"> + Nuevo Producto </button>` : '';
        
        area.innerHTML = `
            <div class="mb-6">
                ${newProductBtn}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                ${manager.products.map(p => `
                    <div class="bg-white p-4 rounded-xl border shadow-sm">
                        <img src="${p.photo}" class="w-full h-32 object-cover rounded mb-2">
                        <h4 class="font-bold">${p.name}</h4>
                        <p class="text-gray-400 text-xs">${p.ref}</p>
                        <div class="flex gap-2 mt-3">
                            ${isAdmin ? `
                                <button onclick="viewController.openEditModal('${p.ref}')" class="text-blue-600 text-sm">Editar</button>
                                <button onclick="viewController.deleteItem('${p.ref}')" class="text-red-600 text-sm">Eliminar</button>
                            ` : ''}
                        </div>
                    </div>
                `).join('')}
            </div>`;
    },

    renderMovements(area) {
        area.innerHTML = `
            <div class="bg-white rounded-xl border overflow-hidden">
                <table class="erp-table w-full">
                    <thead class="bg-gray-50">
                        <tr><th>Fecha</th><th>Ref</th><th>Tipo</th><th>Cant</th></tr>
                    </thead>
                    <tbody>
                        ${manager.movements.slice().reverse().map(m => `
                            <tr class="border-t">
                                <td class="p-3 text-xs">${m.date}</td>
                                <td class="p-3 font-bold">${m.ref}</td>
                                <td class="p-3">${m.type === 'IN' ? '🟢 ENTRADA' : '🔴 SALIDA'}</td>
                                <td class="p-3 font-bold">${m.qty}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`;
    },

    renderStats(area) {
        const low = manager.products.filter(p => p.stock < 5);
        area.innerHTML = `
            <div class="grid grid-cols-2 gap-4">
                <div class="bg-white p-6 rounded-xl border shadow-sm">
                    <h3 class="text-gray-400 text-sm font-bold">TOTAL PRODUCTOS</h3>
                    <p class="text-3xl font-black">${manager.products.length}</p>
                </div>
                <div class="bg-white p-6 rounded-xl border shadow-sm">
                    <h3 class="text-red-400 text-sm font-bold">STOCK BAJO (<5)</h3>
                    <p class="text-3xl font-black text-red-600">${low.length}</p>
                </div>
            </div>`;
    },

    // --- MODALES ---
    openEditModal(ref = null) {
        // Verificar permisos
        if (!manager.isAdmin()) {
            alert("Solo administradores pueden crear o editar productos.");
            return;
        }

        const p = ref ? manager.products.find(prod => prod.ref === ref) : null;
        const modal = document.getElementById('action-modal');
        const container = document.getElementById('modal-container');
        modal.classList.remove('hidden');

        container.innerHTML = `
            <h3 class="text-xl font-bold mb-4">${ref ? 'Editar' : 'Nuevo'} Producto</h3>
            <form id="form-p" class="space-y-3">
                <input type="text" id="m-ref" placeholder="Ref" value="${p?.ref || ''}" ${ref ? 'readonly' : ''} class="w-full p-2 border rounded">
                <input type="text" id="m-name" placeholder="Nombre" value="${p?.name || ''}" class="w-full p-2 border rounded">
                <input type="text" id="m-cat" placeholder="Categoría" value="${p?.category || ''}" class="w-full p-2 border rounded">
                <div class="border-2 border-dashed rounded p-4">
                    <label class="block text-sm font-bold mb-2">Imagen del Producto</label>
                    <input type="file" id="m-photo" accept="image/*" class="w-full p-2 border rounded mb-2">
                    <p class="text-xs text-gray-500">ó ingresa URL:</p>
                    <input type="text" id="m-photo-url" placeholder="https://ejemplo.com/imagen.jpg" value="${p?.photo || ''}" class="w-full p-2 border rounded">
                    <img id="photo-preview" src="${p?.photo || ''}" class="mt-2 max-h-32 rounded ${p?.photo ? '' : 'hidden'}" />
                </div>
                <button type="submit" class="w-full bg-indigo-600 text-white py-2 rounded font-bold">Guardar</button>
                <button type="button" onclick="document.getElementById('action-modal').classList.add('hidden')" class="w-full bg-gray-100 py-2 rounded">Cerrar</button>
            </form>`;

        document.getElementById('form-p').onsubmit = (e) => {
            e.preventDefault();
            const fileInput = document.getElementById('m-photo');
            const photoUrl = document.getElementById('m-photo-url').value;
            
            const handleSave = (imageData) => {
                manager.saveProduct({
                    ref: document.getElementById('m-ref').value,
                    name: document.getElementById('m-name').value,
                    category: document.getElementById('m-cat').value,
                    photo: imageData || photoUrl || 'https://via.placeholder.com/150'
                });
                modal.classList.add('hidden');
                this.show('products');
            };
            
            // Si se seleccionó un archivo, convertirlo a data URL
            if (fileInput.files && fileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    handleSave(event.target.result);
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else {
                handleSave(photoUrl);
            }
        };
        
        // Preview de imagen cuando se selecciona archivo
        document.getElementById('m-photo').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const preview = document.getElementById('photo-preview');
                    preview.src = event.target.result;
                    preview.classList.remove('hidden');
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Preview cuando se ingresa URL manualmente
        document.getElementById('m-photo-url').addEventListener('change', (e) => {
            const url = e.target.value;
            if (url) {
                const preview = document.getElementById('photo-preview');
                preview.src = url;
                preview.classList.remove('hidden');
            }
        });
    },

    openStockModal(ref) {
        const modal = document.getElementById('action-modal');
        const container = document.getElementById('modal-container');
        modal.classList.remove('hidden');

        container.innerHTML = `
            <h3 class="text-xl font-bold mb-4">Ajuste de Stock: ${ref}</h3>
            <form id="form-s" class="space-y-3">
                <select id="s-type" class="w-full p-2 border rounded"><option value="IN">Entrada (+)</option><option value="OUT">Salida (-)</option></select>
                <input type="number" id="s-qty" placeholder="Cantidad" class="w-full p-2 border rounded" required>
                <button type="submit" class="w-full bg-green-600 text-white py-2 rounded font-bold">Procesar</button>
                <button type="button" onclick="document.getElementById('action-modal').classList.add('hidden')" class="w-full bg-gray-100 py-2 rounded">Cancelar</button>
            </form>`;

        document.getElementById('form-s').onsubmit = (e) => {
            e.preventDefault();
            try {
                manager.addMovement(ref, parseInt(document.getElementById('s-qty').value), document.getElementById('s-type').value);
                modal.classList.add('hidden');
                this.show('inventory');
            } catch(err) { alert(err.message); }
        };
    },

    deleteItem(ref) {
        if (!manager.isAdmin()) {
            alert("Solo administradores pueden eliminar productos.");
            return;
        }
        if(confirm("¿Eliminar?")) { manager.deleteProduct(ref); this.show('products'); }
    }
};

// --- 5. EVENTOS INICIALES ---
document.addEventListener('DOMContentLoaded', () => {
    // Registro de usuarios por defecto para pruebas
    if (manager.users.length === 0) {
        manager.registerUser({fullName: "Admin", username: "admin", password: "123", role: "ADMIN"});
        manager.registerUser({fullName: "Empleado Demo", username: "empleado", password: "123", role: "EMPLOYEE"});
    }

    document.getElementById('login-form').onsubmit = (e) => {
        e.preventDefault();
        try {
            manager.login(document.getElementById('login-user').value, document.getElementById('login-pass').value);
            initApp();
        } catch(err) { alert(err.message); }
    };

    if (manager.session) initApp();
});

function initApp() {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-dashboard').classList.remove('hidden');
    
    // Mostrar información del usuario
    const userInfo = document.getElementById('user-info');
    if (userInfo) {
        userInfo.innerHTML = `<strong>${manager.session.fullName}</strong><br><span class="text-xs">${manager.session.role === 'ADMIN' ? 'Administrador' : 'Empleado'}</span>`;
    }
    
    // Controlar visibilidad del menú de estadísticas según rol
    const navStats = document.getElementById('nav-stats');
    if (navStats) {
        if (manager.isAdmin()) {
            navStats.classList.remove('hidden');
        } else {
            navStats.classList.add('hidden');
        }
    }
    
    // Controlar visibilidad del menú de gestión de productos según rol
    const navProducts = document.getElementById('nav-products');
    if (navProducts && !manager.isAdmin()) {
        navProducts.classList.add('hidden');
    }
    
    window.viewController.show('inventory');
}
// --- FUNCIÓN GLOBAL DE LOGOUT ---
window.logout = function() {
    console.log("Cerrando sesión...");
    // 1. Limpiar la sesión del almacenamiento
    sessionStorage.removeItem('nexus_session');
    
    // 2. Limpiar el estado del manager
    manager.session = null;
    
    // 3. Forzar recarga para volver al login y limpiar variables en memoria
    window.location.reload();
};

// --- INICIALIZADOR ACTUALIZADO ---
document.addEventListener('DOMContentLoaded', () => {
    // Vincular el botón de logout del DOM
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.onclick = window.logout;
    }

    // El resto de la lógica de login...
    if (manager.users.length === 0) {
        manager.registerUser({fullName: "Admin", username: "admin", password: "123", role: "ADMIN"});
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            try {
                manager.login(
                    document.getElementById('login-user').value, 
                    document.getElementById('login-pass').value
                );
                initApp();
            } catch(err) { alert(err.message); }
        };
    }

    if (manager.session) initApp();
});
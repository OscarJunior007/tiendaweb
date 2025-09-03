  const productos = [
            {
                id: 1,
                nombre: "Rolex Submariner",
                precio: 8500,
                categoria: "lujo",
                imagen: "img/rolex.webp",
                descripcion: "Reloj de lujo sumergible con movimiento automático"
            },
            {
                id: 2,
                nombre: "Apple Watch Series 9",
                precio: 399,
                categoria: "deportivo",
                imagen: "img/apple.jpg",
                descripcion: "Smartwatch deportivo con GPS y monitor de salud"
            },
            {
                id: 3,
                nombre: "Omega Speedmaster",
                precio: 5200,
                categoria: "clasico",
                imagen: "img/omega.webp",
                descripcion: "Cronógrafo clásico usado en misiones espaciales"
            },
            {
                id: 4,
                nombre: "TAG Heuer Formula 1",
                precio: 1200,
                categoria: "deportivo",
                imagen: "img/tag.jpg",
                descripcion: "Reloj deportivo inspirado en la Fórmula 1"
            },
            {
                id: 5,
                nombre: "Patek Philippe Calatrava",
                precio: 25000,
                categoria: "lujo",
                imagen: "img/patek.jpg",
                descripcion: "Reloj de vestir de alta gama con diseño atemporal"
            },
            {
                id: 6,
                nombre: "Seiko Prospex",
                precio: 350,
                categoria: "clasico",
                imagen: "img/seiko.jpg",
                descripcion: "Reloj de buceo clásico con excelente relación calidad-precio"
            }
        ];

        let carrito = [];
        let filtroActual = 'todos';

        // Inicializar la página
        document.addEventListener('DOMContentLoaded', function() {
            mostrarProductos(productos);
            actualizarContadorCarrito();
        });

        // Mostrar productos
        function mostrarProductos(productosAMostrar) {
            const grid = document.getElementById('products-grid');
            grid.innerHTML = '';

            productosAMostrar.forEach(producto => {
                const productoHTML = `
                    <div class="product-card bg-white rounded-lg shadow-md overflow-hidden" data-categoria="${producto.categoria}">
                        <img src="${producto.imagen}" alt="${producto.nombre}" class="w-full h-64 object-cover">
                        <div class="p-6">
                            <h3 class="text-xl font-semibold mb-2">${producto.nombre}</h3>
                            <p class="text-gray-600 mb-4">${producto.descripcion}</p>
                            <div class="flex justify-between items-center">
                                <span class="text-2xl font-bold text-gray-800">$${producto.precio.toLocaleString()}</span>
                                <button onclick="agregarAlCarrito(${producto.id})" class="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition duration-300">
                                    <i class="fas fa-cart-plus mr-2"></i>Agregar
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                grid.innerHTML += productoHTML;
            });
        }

        // Filtrar productos
        function filterProducts(categoria) {
            filtroActual = categoria;
            
            // Actualizar botones de filtro
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('bg-gray-800', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-800');
            });
            event.target.classList.remove('bg-gray-200', 'text-gray-800');
            event.target.classList.add('bg-gray-800', 'text-white');

            // Filtrar productos
            const productosFiltrados = categoria === 'todos' 
                ? productos 
                : productos.filter(p => p.categoria === categoria);
            
            mostrarProductos(productosFiltrados);
        }

        // Agregar al carrito
        function agregarAlCarrito(productoId) {
            const producto = productos.find(p => p.id === productoId);
            const itemExistente = carrito.find(item => item.id === productoId);

            if (itemExistente) {
                itemExistente.cantidad++;
            } else {
                carrito.push({...producto, cantidad: 1});
            }

            actualizarContadorCarrito();
            mostrarNotificacion('Producto agregado al carrito');
        }

        // Actualizar contador del carrito
        function actualizarContadorCarrito() {
            const contador = document.getElementById('cart-count');
            const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
            contador.textContent = totalItems;
        }

        // Mostrar/ocultar carrito
        document.getElementById('cart-btn').addEventListener('click', function() {
            mostrarCarrito();
        });

        document.getElementById('close-cart').addEventListener('click', function() {
            document.getElementById('cart-modal').classList.remove('show');
        });

        // Mostrar carrito
        function mostrarCarrito() {
            const modal = document.getElementById('cart-modal');
            const itemsContainer = document.getElementById('cart-items');
            const totalElement = document.getElementById('cart-total');

            itemsContainer.innerHTML = '';

            if (carrito.length === 0) {
                itemsContainer.innerHTML = '<p class="text-gray-500 text-center">El carrito está vacío</p>';
                totalElement.textContent = '$0';
            } else {
                let total = 0;
                carrito.forEach(item => {
                    total += item.precio * item.cantidad;
                    itemsContainer.innerHTML += `
                        <div class="flex justify-between items-center border-b pb-2">
                            <div>
                                <h4 class="font-medium">${item.nombre}</h4>
                                <p class="text-sm text-gray-600">$${item.precio.toLocaleString()} x ${item.cantidad}</p>
                            </div>
                            <button onclick="eliminarDelCarrito(${item.id})" class="text-red-500 hover:text-red-700">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                });
                totalElement.textContent = `$${total.toLocaleString()}`;
            }

            modal.classList.add('show');
        }

        // Eliminar del carrito
        function eliminarDelCarrito(productoId) {
            carrito = carrito.filter(item => item.id !== productoId);
            actualizarContadorCarrito();
            mostrarCarrito();
        }

        // Scroll suave a productos
        function scrollToProducts() {
            document.getElementById('productos').scrollIntoView({
                behavior: 'smooth'
            });
        }

        // Mostrar notificación
        function mostrarNotificacion(mensaje) {
            const notificacion = document.createElement('div');
            notificacion.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50';
            notificacion.textContent = mensaje;
            document.body.appendChild(notificacion);

            setTimeout(() => {
                notificacion.remove();
            }, 3000);
        }

        // Cerrar modal al hacer clic fuera
        document.getElementById('cart-modal').addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
// =================================
// CONFIGURACIÓN INICIAL
// =================================

// Tareas iniciales basadas en la reunión del 6 de febrero de 2026
const initialTasks = [
    {
        id: 'task-001',
        title: 'Actualizar PDFs con códigos de descuento',
        description: 'Agregar códigos: "pasos" en libro Cinco Pasos, "vampiro" en Guía Vampiros, "encontrate" en Encuentro. Subir versiones actualizadas al Drive con nomenclatura correcta (ej: vampiro_nuevo.pdf)',
        responsible: 'Patricia Petrecca',
        priority: 'high',
        date: '2026-02-10',
        status: 'pending'
    },
    {
        id: 'task-002',
        title: 'Reemplazar archivos PDF en web',
        description: 'Descargar PDFs actualizados del Drive y reemplazar versiones anteriores en la web. Verificar que los enlaces de descarga funcionen correctamente.',
        responsible: 'Matias Benni',
        priority: 'high',
        date: '2026-02-11',
        status: 'pending'
    },
    {
        id: 'task-003',
        title: 'Diseñar banner horizontal para homepage',
        description: 'Crear banner con tres cuadrados: 1) Guía gratuita, 2) Encuentro/sesión, 3) Ebooks. Considerar opción de video horizontal dinámico de fondo. Enviar diseño a Matias para implementación.',
        responsible: 'Patricia Petrecca',
        priority: 'high',
        date: '2026-02-13',
        status: 'pending'
    },
    {
        id: 'task-004',
        title: 'Buscar y enviar 3 fotos para banner',
        description: 'Seleccionar imágenes profesionales para el banner promocional del súper combo. Enviar a Matias para integración.',
        responsible: 'Patricia Petrecca',
        priority: 'medium',
        date: '2026-02-12',
        status: 'pending'
    },
    {
        id: 'task-005',
        title: 'Finalizar contenido libro y guía de Amor',
        description: 'Completar libro y guía sobre temática amor antes del martes. Este contenido será base para test IA, reels y frases.',
        responsible: 'Patricia Petrecca',
        priority: 'high',
        date: '2026-02-11',
        status: 'pending'
    },
    {
        id: 'task-006',
        title: 'Crear test gratuito con IA (amor)',
        description: 'Usar IA para generar estructura del test basado en contenido del libro y guía de amor. Desplegar en página web una vez validado por Patricia.',
        responsible: 'Matias Benni',
        priority: 'medium',
        date: '2026-02-13',
        status: 'pending'
    },
    {
        id: 'task-007',
        title: 'Validar test a nivel teórico',
        description: 'Revisar preguntas generadas por IA antes de subir a web. Asegurar calidad teórica y coherencia con enfoque terapéutico.',
        responsible: 'Patricia Petrecca',
        priority: 'medium',
        date: '2026-02-14',
        status: 'pending'
    },
    {
        id: 'task-008',
        title: 'Crear contenido redes: cadena de valor',
        description: 'Comunicar proceso completo: descarga guía gratis → código descuento libro → código descuento encuentro. Narrar como historia cohesiva.',
        responsible: 'Mario Eugenia',
        priority: 'high',
        date: '2026-02-12',
        status: 'pending'
    },
    {
        id: 'task-009',
        title: 'Enviar contenido amor a Mario Eugenia',
        description: 'Enviar material de amor (del libro finalizado) para que Mario pueda comenzar campaña el martes. Incluir frases hooks y conceptos clave.',
        responsible: 'Patricia Petrecca',
        priority: 'high',
        date: '2026-02-11',
        status: 'pending'
    },
    {
        id: 'task-010',
        title: 'Post especial 14 de febrero',
        description: 'Diseñar post San Valentín usando imagen potencial de portada libro amor. Crear frase hook que evite clichés. Preparar con anticipación.',
        responsible: 'Mario Eugenia',
        priority: 'medium',
        date: '2026-02-14',
        status: 'pending'
    },
    {
        id: 'task-011',
        title: 'Implementar paleta violeta/lila en feed',
        description: 'Usar tonos lilas y violetas consistentemente en diseño de publicaciones, incluyendo metáforas. Generar asociación visual color = marca.',
        responsible: 'Mario Eugenia',
        priority: 'medium',
        date: '2026-02-15',
        status: 'pending'
    },
    {
        id: 'task-012',
        title: 'Aumentar tamaño de texto en reels',
        description: 'Ajustar tipografía en reels para mejorar legibilidad. Probar incremento de 18pt a 20pt. Balancear con imagen de fondo.',
        responsible: 'Mario Eugenia',
        priority: 'medium',
        date: '2026-02-10',
        status: 'pending'
    },
    {
        id: 'task-013',
        title: 'Crear reel presentación con fotos',
        description: 'Reel fijo de 5-6 fotos con texto y voz en off: sillón, café, manos, etc. Títulos posibles: "presentación" o "acerca de mí". Para perfil Instagram y web.',
        responsible: 'Patricia Petrecca',
        priority: 'medium',
        date: '2026-02-16',
        status: 'pending'
    },
    {
        id: 'task-014',
        title: 'Crear reel: psicología de movimiento',
        description: 'Segundo reel fijo explicando concepto y razón detrás de "psicología de movimiento". Formato similar al reel de presentación.',
        responsible: 'Mario Eugenia',
        priority: 'low',
        date: '2026-02-18',
        status: 'pending'
    },
    {
        id: 'task-015',
        title: 'Reorganizar cuadrícula Instagram',
        description: 'Usar función "reorganizar cuadrícula" para mejorar orden visual del feed. Priorizar contenido reciente e importante arriba.',
        responsible: 'Mario Eugenia',
        priority: 'low',
        date: '2026-02-12',
        status: 'pending'
    },
    {
        id: 'task-016',
        title: 'Implementar hooks en publicaciones',
        description: 'Usar frases gancho al inicio: "¿sabías qué?", "tres secretos", etc. Aplicar en posts e historias para optimizar algoritmo.',
        responsible: 'Mario Eugenia',
        priority: 'medium',
        date: '2026-02-13',
        status: 'pending'
    },
    {
        id: 'task-017',
        title: 'Buscar y usar música en tendencia',
        description: 'Consultar sección tendencias de Instagram. Usar música trending en todos los reels. Evitar música genérica sin tracción.',
        responsible: 'Mario Eugenia',
        priority: 'medium',
        date: '2026-02-10',
        status: 'pending'
    },
    {
        id: 'task-018',
        title: 'Publicar historias orgánicas aspiracionales',
        description: 'Compartir contenido personal: lugares visitados, castillo, cafeterías, día a día en Europa. Mostrar lado humano y aspiracional.',
        responsible: 'Patricia Petrecca',
        priority: 'low',
        date: '2026-02-15',
        status: 'pending'
    },
    {
        id: 'task-019',
        title: 'Investigar Sora 2 para clonación de voz',
        description: 'Probar app Sora 2 para clonar voz de Patricia. Evaluar calidad y viabilidad para automatizar videos YouTube con voz en off.',
        responsible: 'Patricia Petrecca',
        priority: 'low',
        date: '2026-02-20',
        status: 'pending'
    },
    {
        id: 'task-020',
        title: 'Implementar up-selling en checkout',
        description: 'Configurar sugerencia automática: "Agregar otro libro al carrito con descuento adicional". Investigar opciones técnicas disponibles.',
        responsible: 'Matias Benni',
        priority: 'medium',
        date: '2026-02-17',
        status: 'pending'
    },
    {
        id: 'task-021',
        title: 'Planificar apertura canal YouTube',
        description: 'Definir estrategia de contenido para YouTube post-finalización web. Considerar automatización con IA y voz clonada.',
        responsible: 'Equipo',
        priority: 'low',
        date: '2026-02-28',
        status: 'pending'
    },
    {
        id: 'task-022',
        title: 'Llamada seguimiento semanal',
        description: 'Reunión corta para revisar: códigos de descuento implementados, test amor validado, contenido redes y engagement.',
        responsible: 'Equipo',
        priority: 'high',
        date: '2026-02-13',
        status: 'pending'
    }
];

// =================================
// ESTADO DE LA APLICACIÓN
// =================================

let tasks = [];
let currentFilter = 'all';
let editingTaskId = null;

// =================================
// INICIALIZACIÓN
// =================================

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    initEventListeners();
    renderTasks();
    updateStats();
    updateLastUpdateTime();
});

// =================================
// GESTIÓN DE DATOS
// =================================

function loadTasks() {
    const storedTasks = localStorage.getItem('psiPatTasks');
    
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    } else {
        // Primera carga: usar tareas iniciales
        tasks = initialTasks;
        saveTasks();
    }
}

function saveTasks() {
    localStorage.setItem('psiPatTasks', JSON.stringify(tasks));
    localStorage.setItem('psiPatLastUpdate', new Date().toISOString());
    updateLastUpdateTime();
}

function updateLastUpdateTime() {
    const lastUpdate = localStorage.getItem('psiPatLastUpdate');
    const lastUpdateElement = document.getElementById('lastUpdate');
    
    if (lastUpdate && lastUpdateElement) {
        const date = new Date(lastUpdate);
        lastUpdateElement.textContent = date.toLocaleString('es-AR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// =================================
// EVENT LISTENERS
// =================================

function initEventListeners() {
    // Botón nueva tarea
    document.getElementById('addTaskBtn').addEventListener('click', openModal);
    
    // Modal
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    
    // Cerrar modal al hacer click fuera
    document.getElementById('taskModal').addEventListener('click', (e) => {
        if (e.target.id === 'taskModal') {
            closeModal();
        }
    });
    
    // Formulario
    document.getElementById('taskForm').addEventListener('submit', handleFormSubmit);
    
    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            handleFilterChange(e.target.dataset.filter);
        });
    });
}

// =================================
// RENDERIZADO
// =================================

function renderTasks() {
    const taskList = document.getElementById('taskList');
    const filteredTasks = getFilteredTasks();
    
    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <div class="text-center" style="padding: 3rem; color: var(--text-muted);">
                <p style="font-size: 1.1rem;">No hay tareas que coincidan con el filtro seleccionado</p>
            </div>
        `;
        return;
    }
    
    taskList.innerHTML = filteredTasks.map(task => createTaskHTML(task)).join('');
    
    // Agregar event listeners a las tareas
    attachTaskEventListeners();
}

function createTaskHTML(task) {
    const priorityClass = `priority-${task.priority}`;
    const statusClass = task.status === 'completed' ? 'completed' : '';
    const dateFormatted = task.date ? new Date(task.date).toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }) : 'Sin fecha';
    
    return `
        <div class="task-item ${priorityClass} ${statusClass}" data-task-id="${task.id}">
            <div class="task-header">
                <div class="task-title-section">
                    <h3 class="task-title">${task.title}</h3>
                    ${task.description ? `<p class="task-description">${task.description}</p>` : ''}
                </div>
                <div class="task-actions">
                    <button onclick="editTask('${task.id}')" title="Editar">✏️</button>
                    <button onclick="deleteTask('${task.id}')" title="Eliminar">🗑️</button>
                </div>
            </div>
            <div class="task-meta">
                <div class="task-meta-item">
                    <span>👤</span>
                    <strong>${task.responsible}</strong>
                </div>
                <div class="task-meta-item">
                    <span>📅</span>
                    <span>${dateFormatted}</span>
                </div>
                <div class="task-meta-item">
                    <span class="badge badge-${task.status}">${getStatusLabel(task.status)}</span>
                </div>
                <div class="task-meta-item">
                    <span class="badge badge-${task.priority}">${getPriorityLabel(task.priority)}</span>
                </div>
            </div>
        </div>
    `;
}

function attachTaskEventListeners() {
    // Click en tarjeta para cambiar estado
    document.querySelectorAll('.task-item').forEach(item => {
        item.addEventListener('click', (e) => {
            // Evitar cambio de estado si se hace click en botones de acción
            if (e.target.closest('.task-actions')) {
                return;
            }
            
            const taskId = item.dataset.taskId;
            cycleTaskStatus(taskId);
        });
    });
}

// =================================
// GESTIÓN DE TAREAS
// =================================

function cycleTaskStatus(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    // Ciclo: pending -> in-progress -> completed -> pending
    const statusCycle = {
        'pending': 'in-progress',
        'in-progress': 'completed',
        'completed': 'pending'
    };
    
    task.status = statusCycle[task.status];
    saveTasks();
    renderTasks();
    updateStats();
}

function addTask(taskData) {
    const newTask = {
        id: `task-${Date.now()}`,
        ...taskData
    };
    
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    updateStats();
}

function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    editingTaskId = taskId;
    
    // Rellenar formulario
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskResponsible').value = task.responsible;
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskDate').value = task.date || '';
    document.getElementById('taskStatus').value = task.status;
    
    document.getElementById('modalTitle').textContent = 'Editar Tarea';
    openModal();
}

function updateTask(taskId, taskData) {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;
    
    tasks[taskIndex] = {
        ...tasks[taskIndex],
        ...taskData
    };
    
    saveTasks();
    renderTasks();
    updateStats();
}

function deleteTask(taskId) {
    if (!confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
        return;
    }
    
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasks();
    renderTasks();
    updateStats();
}

// =================================
// MODAL
// =================================

function openModal() {
    document.getElementById('taskModal').classList.add('active');
}

function closeModal() {
    document.getElementById('taskModal').classList.remove('active');
    document.getElementById('taskForm').reset();
    document.getElementById('modalTitle').textContent = 'Nueva Tarea';
    editingTaskId = null;
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const taskData = {
        title: document.getElementById('taskTitle').value,
        description: document.getElementById('taskDescription').value,
        responsible: document.getElementById('taskResponsible').value,
        priority: document.getElementById('taskPriority').value,
        date: document.getElementById('taskDate').value,
        status: document.getElementById('taskStatus').value
    };
    
    if (editingTaskId) {
        updateTask(editingTaskId, taskData);
    } else {
        addTask(taskData);
    }
    
    closeModal();
}

// =================================
// FILTROS
// =================================

function handleFilterChange(filter) {
    currentFilter = filter;
    
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });
    
    renderTasks();
}

function getFilteredTasks() {
    switch (currentFilter) {
        case 'all':
            return tasks;
        case 'pending':
            return tasks.filter(t => t.status === 'pending');
        case 'in-progress':
            return tasks.filter(t => t.status === 'in-progress');
        case 'completed':
            return tasks.filter(t => t.status === 'completed');
        case 'high':
            return tasks.filter(t => t.priority === 'high');
        default:
            return tasks;
    }
}

// =================================
// ESTADÍSTICAS
// =================================

function updateStats() {
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('pendingTasks').textContent = pending;
    document.getElementById('inProgressTasks').textContent = inProgress;
    document.getElementById('completedTasks').textContent = completed;
    
    // Actualizar barra de progreso
    const progressPercent = total > 0 ? (completed / total) * 100 : 0;
    document.getElementById('progressFill').style.width = `${progressPercent}%`;
}

// =================================
// UTILIDADES
// =================================

function getStatusLabel(status) {
    const labels = {
        'pending': 'Pendiente',
        'in-progress': 'En progreso',
        'completed': 'Completada'
    };
    return labels[status] || status;
}

function getPriorityLabel(priority) {
    const labels = {
        'high': 'Alta',
        'medium': 'Media',
        'low': 'Baja'
    };
    return labels[priority] || priority;
}

// =================================
// EXPORTAR DATOS
// =================================

function exportTasks() {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `psi-pat-tasks-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
}

// Hacer función disponible globalmente para uso futuro
window.exportTasks = exportTasks;

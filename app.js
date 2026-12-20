// Task management demo app
(function() {
  'use strict';

  // Sample tasks for the hero mockup
  const tasks = [
    { id: 1, title: 'Спроектировать новую функцию', completed: false, priority: 'high', due: 'Сегодня' },
    { id: 2, title: 'Провести код-ревью', completed: true, priority: 'medium', due: 'Вчера' },
    { id: 3, title: 'Подготовить презентацию', completed: false, priority: 'high', due: 'Завтра' },
    { id: 4, title: 'Написать документацию', completed: false, priority: 'low', due: '15.12' },
    { id: 5, title: 'Согласовать дизайн с клиентом', completed: false, priority: 'medium', due: 'Сегодня' },
  ];

  // Render tasks in hero mockup
  function renderTasksInHero(container) {
    if (!container) return;
    
    let html = '<div class="task-list">';
    tasks.forEach(task => {
      const status = task.completed ? '✓' : '○';
      const priorityColor = task.priority === 'high' ? '#ef4444' : 
                           task.priority === 'medium' ? '#f59e0b' : '#10b981';
      
      html += `
        <div class="task-item" data-id="${task.id}">
          <span class="task-checkbox" style="color: ${priorityColor}">${status}</span>
          <span class="task-title">${task.title}</span>
          <span class="task-meta" style="color: #6b7280; font-size: 0.8rem; margin-left: auto;">${task.priority}</span>
        </div>
      `;
    });
    html += '</div>';
    
    container.innerHTML = html;
  }

  // Render demo app in preview section
  function renderDemoApp(container) {
    if (!container) return;
    
    const appContainer = document.createElement('div');
    appContainer.id = 'demo-app';
    
    const tasks = [
      { id: 1, title: 'Спроектировать новую функцию', completed: false, priority: 'high', due: 'Сегодня' },
      { id: 2, title: 'Провести код-ревью', completed: true, priority: 'medium', due: 'Вчера' },
      { id: 3, title: 'Подготовить презентацию', completed: false, priority: 'high', due: 'Завтра' },
      { id: 4, title: 'Написать документацию', completed: false, priority: 'low', due: '15.12' },
    ];
    
    let html = `
      <div class="demo-app">
        <div class="demo-header">
          <h2>FlowTask — Демо приложения</h2>
          <p>Здесь вы можете управлять своими задачами прямо в браузере!</p>
        </div>
        
        <div class="demo-input-section">
          <input type="text" id="task-input" placeholder="Добавить новую задачу...">
          <button id="add-task-btn">Добавить</button>
        </div>
        
        <div class="demo-tasks-section">
          <div id="tasks-list"></div>
        </div>
        
        <div class="demo-stats">
          <p>Всего задач: <span id="total-tasks">0</span></p>
          <p>Выполнено: <span id="completed-tasks">0</span></p>
          <p>Осталось: <span id="remaining-tasks">0</span></p>
        </div>
      </div>
    `;
    
    container.innerHTML = html;
    
    // Add event listeners
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-task-btn');
    const tasksList = document.getElementById('tasks-list');
    
    function renderTasks() {
      const activeTasks = tasks.filter(t => !t.completed);
      let listHtml = activeTasks.map(task => {
        const priorityClass = task.priority === 'high' ? 'priority-high' : 
                             task.priority === 'medium' ? 'priority-medium' : 'priority-low';
        return `
          <div class="demo-task-item priority-${priorityClass}" data-id="${task.id}">
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   data-task-id="${task.id}">
            <span>${task.title}</span>
            <button class="delete-btn" data-task-id="${task.id}">✕</button>
          </div>
        `;
      }).join('');
      
      // Completed tasks
      const completedTasks = tasks.filter(t => t.completed);
      listHtml += completedTasks.map(task => {
        return `
          <div class="demo-task-item completed" data-id="${task.id}">
            <input type="checkbox" checked>
            <span style="opacity: 0.6;">${task.title}</span>
            <button class="delete-btn" data-task-id="${task.id}">✕</button>
          </div>
        `;
      }).join('');
      
      tasksList.innerHTML = listHtml;
      
      // Update stats
      document.getElementById('total-tasks').textContent = tasks.length;
      document.getElementById('completed-tasks').textContent = completedTasks.length;
      document.getElementById('remaining-tasks').textContent = activeTasks.length;
    }
    
    function addTask(title) {
      if (!title.trim()) return;
      const newTask = {
        id: Date.now(),
        title: title.trim(),
        completed: false,
        priority: 'medium'
      };
      tasks.push(newTask);
      renderTasks();
    }
    
    tasksList.addEventListener('change', (e) => {
      if (e.target.tagName === 'INPUT' && e.target.type === 'checkbox') {
        const taskId = parseInt(e.target.dataset.taskId);
        const task = tasks.find(t => t.id === taskId);
        if (task) {
          task.completed = e.target.checked;
          renderTasks();
        }
      }
    });
    
    tasksList.addEventListener('click', (e) => {
      if (e.target.classList.contains('delete-btn')) {
        const taskId = parseInt(e.target.dataset.taskId);
        tasks = tasks.filter(t => t.id !== taskId);
        renderTasks();
      }
    });
    
    addBtn.addEventListener('click', () => {
      const title = taskInput.value;
      if (title.trim()) {
        addTask(title);
        taskInput.value = '';
      }
    });
    
    // Allow Enter key
    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        addTask(taskInput.value);
      }
    });
    
    renderTasks();
  }

  // Initialize on page load
  document.addEventListener('DOMContentLoaded', () => {
    // Render hero tasks
    const heroContent = document.querySelector('#app-content');
    if (heroContent) {
      renderTasksInHero(heroContent);
    }
    
    // Render demo app
    renderDemoApp(document.getElementById('demo-app'));
  });

})();

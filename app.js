const express = require('express');
const app = express();
const PORT = 3000;


app.set('view engine', 'ejs');


app.use(express.urlencoded({ extended: true }));


let tasks = [];


app.get('/', (req, res) => {
    res.render('index', {tasksList: tasks});
});


app.post('/add', (req, res) => {
    const newTaskName = req.body.newTask;
    if (newTaskName) {
        const newTask = {
            id: Date.now(), 
            name: newTaskName,
            completed: false
        };
        tasks.push(newTask);
    }
    res.redirect('/'); 
});


app.get('/edit/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (task) {
        res.render('edit', { task: task });
    } else {
        res.redirect('/');
    }
});


app.post('/edit/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const updatedName = req.body.taskName;
    const isCompleted = req.body.completed === 'on';

    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex !== -1) {
        tasks[taskIndex].name = updatedName;
        tasks[taskIndex].completed = isCompleted;
    }
    res.redirect('/');
});


app.post('/delete', (req, res) => {
    const taskId = parseInt(req.body.taskId);
    tasks = tasks.filter(task => task.id !== taskId);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
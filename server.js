const express = require('express'); // Ngebuat server
const cors = require('cors'); // Ngizinin akses lintas origin
const app = express(); // Ngebuat aplikasi Express
const PORT = 3000; // Nentuin port server yang dipake

// Buat server bisa nerima request lintas origin
app.use(cors());

// Ngubah request body yg formatnya JSON jadi objek JavaScript
app.use(express.json());

// Array buat nyimpen list to-do
let todos = [
    { id: 1, text: 'Belajar Express.js', completed: false },
    { id: 2, text: 'Membuat REST API', completed: false },
    { id: 3, text: 'Testing dengan Postman', completed: true }
];

// Endpoint GET buat ngambil semua data to-do
app.get('/api/todos', (req, res) => {

    // Ngirim respons JSON yg isinya semua data to-do
    res.json({
        success: true,
        message: 'Data to-do berhasil diambil',
        data: todos
    });

});

// Endpoint POST buat nambahin data to-do
app.post('/api/todos', (req, res) => {

    // Ngambil nilai text dari request body yg dikirim client
    const { text } = req.body;

    // Ngecek text kosong atau hanya berisi spasi
    if (!text || !text.trim()) {

        // Berhentiin proses trus ngirim status 400 kalo nggak valid
        return res.status(400).json({
            success: false,
            message: 'Text to-do tidak boleh kosong'
        });
    }

    // Ngebuat objek to-do yg baru dengan tiga properti
    const newTodo = {

        // Ngebuat ID baru berdasarkan ID terbesar yang udah ada
        id: todos.length > 0
            ? Math.max(...todos.map(todo => todo.id)) + 1
            : 1, // Kalo array kosong, ID mulai dari 1

        // Ngisi text make input dari client sama apus spasi yg berlebih
        text: text.trim(),

        // Ngasih status awalnya false (belum selesai)
        completed: false
    };

    // Nambahin objek to-do baru ke dalam array todos
    todos.push(newTodo);

    // Mengirim respons dengan status 201 (berhasil membuat data baru)
    res.status(201).json({
        success: true,
        message: 'To-do berhasil ditambahkan',
        data: newTodo
    });
});

// Jalanin server make port yang udah ditentuin
app.listen(PORT, () => {

    // Nampilin pesan kalo server berhasil dijalankan
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

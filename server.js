const express = require('express')
const path = require('path')
const app = express()
const PORT = process.env.PORT || 3000
app.use(express.json())
app.use(express.static('public'))
app.get('/api/time', (req, res) => {
 res.json({ time: new Date() })
})
app.use((req, res) => {
 res.status(404).sendFile(path.join(__dirname, 'public/404.html'))
})
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

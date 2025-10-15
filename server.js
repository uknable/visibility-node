const cors = require('cors')
const express = require('express')
const bodyParser = require('body-parser')
const path = require('path')
const app = express()
const { pool } = require("./config")	
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(bodyParser.json())
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
)

app.get('/', (request, response) => {
  response.json({ info: 'Visibility Tile Flip API' })
})

app.get('/board_state', (request, response) => {
	pool.query('SELECT * FROM board_state')
	.then((res) => {
		response.json({ info: res.rows })
	})
	.catch((err) => {
		console.log(err)
	})
})

app.put('/puzzle_solved', (request, response) => {
	const { xPos, yPos } = request.body

	console.log(xPos, yPos)

	var queryText = `UPDATE board_state SET solved=solved+1, in_progress=in_progress-1 WHERE tile='{${xPos}, ${yPos}}' AND solved<3`

	pool.query(queryText)
	.then((res) => {
		response.json ({ info: res })
	})
	.catch((err) => {
		console.log(err)
	})
})

app.put('/puzzle_inprogress', (request, response) => {
	const { xPos, yPos } = request.body

	console.log(xPos, yPos)

	var queryText = `UPDATE board_state SET in_progress=in_progress+1 WHERE tile='{${xPos}, ${yPos}}' AND solved<3`

	pool.query(queryText)
	.then((res) => {
		response.json ({ info: res })
	})
	.catch((err) => {
		console.log(err)
	})
})

app.put('/puzzle_decprogress', (request, response) => {
	const { xPos, yPos } = request.body

	console.log(xPos, yPos)

	var queryText = `UPDATE board_state SET in_progress=in_progress-1 WHERE tile='{${xPos}, ${yPos}}'`

	pool.query(queryText)
	.then((res) => {
		response.json ({ info: res })
	})
	.catch((err) => {
		console.log(err)
	})
})

app.get('/board_state_reset', (request, response) => {

	const queryText = 'UPDATE board_state SET solved=0'

	pool.query(queryText)
	.then((res) => {
		response.json ({ info: res })
	})
	.catch((err) => {
		console.log(err)
	})
})

app.get('/reset_inprogress', (request, response) => {

	const queryText = 'UPDATE board_state SET in_progress=0'

	pool.query(queryText)
	.then((res) => {
		response.json ({ info: res })
	})
	.catch((err) => {
		console.log(err)
	})
})


app.listen(PORT, () => {
  console.log(`App running on port ${PORT}.`)
})
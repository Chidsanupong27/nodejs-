const expres = require('express')
const router = expres.Router()


router.get('/' , (req,res) => {
    res.send('users home page')
})

router.get('/:id', (req,res) => {
    res.send(`User ID : ${req.params.id}`)
})

module.exports = router
const testimonys = require('../model/testimony')

exports.addfeedback = async (req, res) => {
    console.log("indise addfeedback controller")

    const { username, email, message } = req.body

    try {

        const newUser = new testimonys({ username, email, message })
        await newUser.save()
        res.status(200).json(newUser)

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAllTestimonyConttroller = async (req, res) => {
    console.log("inside getAllTestimonyConttroller")

    try {

        const testimony = await testimonys.find()
        res.status(200).json(testimony)

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.updateStatusController = async (req, res) => {
    console.log("inside updateStatusController")

    const {id} = req.params
    const status = req.query.status

    try {

        const updatedStatus = await testimonys.findByIdAndUpdate({_id:id},{status:status},{new:true})
        res.status(200).json(updatedStatus)

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getApprovedStatusController = async (req, res) => {
    console.log("inside getApprovedStatusController")

    try {

        const ApprovedStatus = await testimonys.find({status:"Approved"})
        res.status(200).json(ApprovedStatus)

    } catch (error) {
        res.status(500).json(error)
    }
}


const express = require("express")
const { signup, login, getUsers,
    cornfirmIdentifier, resetPassword,
    updateUserInfo, deleteUser,
    getProfile, updateProfile,
} = require("../controllers/userAuth")
const { authorize, protect } = require("../middleware/authUser")
const uploadUserImage = require('../middleware/uploadUserImage')

const router = express.Router();

router.post('/signup', uploadUserImage.single('profile'), signup);
router.post('/login', login);
router.post('/cornfirmIdentifier', cornfirmIdentifier)
router.put('/resetPassword', protect, resetPassword)

router.get('/getUsers', protect, authorize("admin", "superadmin"), getUsers);
router.put('/updateUserInfor', protect, authorize('admin'), updateUserInfo)

router.delete('/deleteUser', protect, deleteUser)

router.get('/getProfile', protect, getProfile)
router.put('/updateProfile', protect, uploadUserImage.single('profile'), updateProfile)



module.exports = router;
const User = require("../models/Users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cloudinary = require("cloudinary").v2;

exports.signup = async (req, res) =>{
    try {

        const { email, first_name, middle_name, last_name, gender,
            date_of_birth, guardian_first_name, guardian_last_name, 
            guardian_phone, password
        } = req.body;

        if (!email || !first_name || !middle_name || !last_name || !gender ||
          !date_of_birth || !guardian_first_name || !guardian_last_name || 
          !guardian_phone || !password) {
          return res.status(400).json({ message: "Missing required fields" });
        }

        const existingUser = await User.findOne({
          $or: [{ email }, { guardian_phone }]
        });
        
        if (existingUser) {
          return res.status(400).json({
            message: existingUser.email === email 
              ? "Email exists!" 
              : "Phone number exists!"
          });
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const data = {
            email: email.trim(),
            first_name: first_name.trim(), 
            middle_name: middle_name.trim(), 
            last_name: last_name.trim(), 
            gender: gender.trim(),
            date_of_birth: date_of_birth.trim(), 
            guardian_first_name: guardian_first_name.trim(), 
            guardian_last_name: guardian_last_name.trim(), 
            guardian_phone: guardian_phone.trim(),
            password: hashedPassword,
        }

        if (req.file) {
            data.image = req.file.path;
            data.imagePublicId = req.file.filename;
        }

    const userData = await User.create(data);

    const token = jwt.sign({
        id: userData._id,
        role: userData.role,
        fname: userData.first_name,
        email: userData.email,
    }, process.env.JWT_SECRET, 
      { expiresIn: "48h"})

      const userSafe = userData.toObject();
      delete userSafe.password;

      return res.json({ success: true, message: "Saved successfully!", token, user: userSafe });
        
        
    } catch (error) {
        res.status(500).json({ success: false, message: "Sever failure!"});
        console.log("Server error", error)        
    }
}

exports.login = async (req, res) => {
    try {
        const { identifier, password } = req.body;

        const user = await User.findOne({
            $or : [
                { guardian_phone: identifier},
                { email : identifier}
            ]
        });

        if (!user) {
            return res.status(400).json({ success: false, message: "User not found!"})
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ success: false, message: "Wrong password!"})
        }

        const token = jwt.sign({
            id: user._id,
            email: user.email,
            fname: user.first_name,
            role: user.role
        }, process.env.JWT_SECRET, {
            expiresIn: '48h'
        })

        res.json({ token })

        
    } catch (error) {
        res.status(500).json({ success: false, message: "Sever failure!"});
        console.log("Server error", error)        
    }
}

exports.getUsers = async (req, res) => {
    try {
  
      const users = await User.find().select("-password")
      if (users.length === 0) return res.json({ message: "No Users" })
      res.json({ users })
  
    } catch (error) {
      console.error(error)
    }
  }

//reset of password, 1. confirm email

exports.cornfirmIdentifier = async (req, res) => {  
    try {
      const { identifier } = req.body;
  
      const userExist = await User.findOne({
        $or: [
          { guardian_phone: identifier },
          { email: identifier }
        ]
      });
  
      if (!userExist){
       return res.status(404).json({ message : "User not found!"})
      }
  
      return res.status(200).json({ message : "Success", userId: userExist._id})
      
    } catch (error) {
      res.status(500).json({ message: "Server error" })    
    }
  }

  exports.resetPassword = async (req, res) => {
    try {
      const { id } = req.params;
      const { password } = req.body;
  
      if (!password) {
        return res.status(400).json({ message: "Password is required" });
      }
  
      const trimmedPassword = password.trim();
  
      if (trimmedPassword.length < 6) {
        return res.status(400).json({ message: "Password too short" });
      }
  
      // Hash password
      const hashedPassword = await bcrypt.hash(trimmedPassword, 10);
  
      const user = await User.findByIdAndUpdate(
        id,
        { password: hashedPassword },
        { new: true }
      );
  
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
  
      res.status(200).json({ message: "Password reset successful" });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  };

  exports.updateUserInfo = async (req, res) => {
    try {
      const { email, first_name, middle_name, last_name, gender,
        date_of_birth, guardian_first_name, guardian_last_name, 
        guardian_phone, role } = req.body
  
      const updateData = {}
      if (first_name) updateData.first_name = first_name.trim()
      if (middle_name) updateData.middle_name = middle_name.trim()
      if (last_name) updateData.last_name = last_name.trim()
      if (email) updateData.email = email.trim()
      if (gender) updateData.gender = gender.trim()
      if (date_of_birth) updateData.date_of_birth = date_of_birth.trim()
      if (guardian_first_name) updateData.guardian_first_name = guardian_first_name.trim()
      if (guardian_phone) updateData.guardian_phone = guardian_phone.trim()
      if (guardian_last_name) updateData.guardian_last_name = guardian_last_name.trim()
      if (role) updateData.role = role.trim()
  
      if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
          message: "No valid fields provided for update",
        })
      }
  
      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      )
  
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" })
      }
  
      // ✅ Return the full updated user
      return res.status(200).json({
        message: "User updated successfully",
        updatedUser, // <--- this is critical
      })
    } catch (err) {
      console.error("Update user error:", err)
      res.status(500).json({ message: "Server error" })
    }
  }


  exports.deleteUser = async (req, res) => {
    try {
      const { id } = req.params

      const deletedUser = await User.findById(id);
  
      if (!deletedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      if (deletedUser.imagePublicId){
        await cloudinary.uploader.destroy(deletedUser.imagePublicId)
      }

      await User.findByIdAndDelete(id)
  
      return res.status(200).json({
        message: "User deleted successfully",
        deletedUserId: deletedUser._id, // <-- send ID for frontend
      });
    } catch (err) {
      console.error("Delete user error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  
  exports.getProfile = async (req, res) => {
    const { id } = req.params; // ✅ correct param
  
    try {
      const profile = await User.findById(id).select(
        "first_name middle_name gender date_of_birth date_of_admission admission_number last_name email image"
      );
  
      if (!profile) {
        return res.status(404).json({ message: "Profile not found!" });
      }
  
      return res.status(200).json({ profile });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
  
  
  exports.updateProfile = async (req, res) => {
    const { id } = req.params;
    const { first_name, middle_name, 
      gender, date_of_birth, last_name, email, image } = req.body;

      if ( !first_name || !middle_name || 
        !gender || !date_of_birth || !last_name || !email ){
        return res.status(400).json({ success: false, message: "All details required!"})
      }
  
    try {

      const existingProfile = await User.findById(id)
      if (!existingProfile){
        return res.status(404).json({ success: false, message: "User not found"})
      }

      const updateData = {
        first_name, middle_name, 
      gender, date_of_birth, last_name, email, image,
      }

      if (req.file) {
        if (existingProfile.imagePublicId){
          await cloudinary.uploader.destroy(existingProfile.imagePublicId)
        }

        updateData.image = req.file.path
        updateData.imagePublicId = req.file.filename
      }

      const updatedProfile = await User.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
      })      
  
      return res.status(200).json({
        success: true,
        profile: updatedProfile,
        response: { message: "Profile updated successfully" },
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
const express = require("express");
const router = express.Router();

const Attendance = require("../models/attendance");


// CREATE Attendance
router.post("/add", async (req, res) => {
  try {
    const attendance = new Attendance(req.body);

    const savedAttendance = await attendance.save();

    res.status(201).json({
      success: true,
      data: savedAttendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// GET ALL Attendance
router.get("/", async (req, res) => {
  try {
    const attendanceList = await Attendance.find();

    res.status(200).json({
      success: true,
      count: attendanceList.length,
      data: attendanceList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// GET SINGLE Attendance
router.get("/:id", async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance not found",
      });
    }

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// UPDATE Attendance
router.put("/:id", async (req, res) => {
  try {
    const updatedAttendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      data: updatedAttendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// DELETE Attendance
router.delete("/:id", async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Attendance deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
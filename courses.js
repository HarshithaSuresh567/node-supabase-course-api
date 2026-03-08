import express from "express";
import supabase from "../supabaseClient.js";
import validateEnrollment from "../middleware/validateEnrollment.js";

const router = express.Router();

//Get all courses
router.get ("/courses", async (req, res) => {
    const {data, error} = await supabase
    .from("courses")
    .select("*");

    if (error) {
        return res.status(500).json ({ error: error.message });
    }

    res.json(data);
});

//Enroll student
router.post("/enroll",
    validateEnrollment, async (req, res) => {
        const { student_name, course_id } = req.body;

        const { data, error } = await supabase
        .from("enrollments")
        .insert([{ student_name, course_id}]);

        if (error) {
            return res.status(500).json({ error: error.message });

    
        }
        res.json({
            message: "Student enrolled successfuly",
            data
        });
    });

 //Get enrollements for a course
 router.get("/course/:id/enrollments",
    async (req, res) => {
        const courseId = req.params.id;
        const { data, error } = await supabase
        .from("enrollemnts")
        .select("student_name, course_id")
        .eq("course_id", courseId);

        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.json(data);
    });
    
    export default router;

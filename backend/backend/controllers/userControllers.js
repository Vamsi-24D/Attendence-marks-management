var nodemailer = require("nodemailer");
const pool = require("../config/config");

const signup = async (req, res) => {
  try {
    const {
      name,
      phonenumber,
      parentphonenumber,
      password,
      pinnumber,
      email,
      branch,
    } = req.body;
    const newuser = await pool.query(
      `
      INSERT INTO signupstudents (name, phonenumber,parentphonenumber, password, pinnumber, email, branch) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [name, phonenumber, parentphonenumber, password, pinnumber, email, branch]
    );
    res.json(newuser.rows[0]);
  } catch (error) {
    console.error("Error during signup:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
const login = async (req, res) => {
  const { email, password } = req.params;
  try {
    const user = await pool.query(
      "SELECT * FROM students WHERE email = $1 AND password = $2",
      [email, password]
    );
    if (user.rows.length === 0) {
      res.status(404).json("User not found");
    } else {
      res.status(200).json(user.rows[0]);
    }
  } catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json("Error retrieving user");
  }
};
const getstuattendance = async (req, res) => {
  const { pinnumber } = req.params;
  try {
    const user = await pool.query(
      "SELECT * FROM actualattendance WHERE pinnumber = $1",
      [pinnumber]
    );
    if (user.rows.length === 0) {
      res.status(404).json("User not found");
    } else {
      res.status(200).json(user.rows[0]);
    }
  } catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json("Error retrieving user");
  }
};

const adminlogin = async (req, res) => {
  const { email, password } = req.params;
  try {
    const user = await pool.query(
      "SELECT * FROM teachers WHERE email = $1 AND password = $2",
      [email, password]
    );
    if (user.rows.length === 0) {
      res.status(404).json("User not found");
    } else {
      res.status(200).json(user.rows[0]);
    }
  } catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json("Error retrieving user");
  }
};
const verifyusers = async (req, res) => {
  try {
    const user = await pool.query("SELECT * FROM signupstudents ");
    if (user.rows.length === 0) {
      res.status(404).json("NULL USERS");
    } else {
      res.status(200).json(user.rows);
    }
  } catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json("Error retrieving user");
  }
};
let emailSent = false;
const approveusers = async (req, res) => {
  if (!emailSent) {
    const pinnumber = req.body.pinnumber;

    // Fetch email associated with the pin number
    const emailQuery = "SELECT email FROM signupstudents WHERE pinnumber = $1";
    pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
      if (emailError) {
        console.error("Error fetching email:", emailError);
        return res.status(500).json({ error: "Internal Server Error" });
      }

      const receiverEmail = emailResults.rows[0]?.email; // Assuming email is retrieved properly

      const insertQuery =
        "INSERT INTO students SELECT * FROM signupstudents where pinnumber=$1";
      pool.query(insertQuery, [pinnumber], (insertError, insertResults) => {
        if (insertError) {
          console.error("Error inserting into students_2:", insertError);
          return res.status(500).json({ error: "Internal Server Error" });
        }
      });

      const deleteQuery = `DELETE FROM signupstudents WHERE pinnumber = $1`;
      pool.query(deleteQuery, [pinnumber], (deleteError, deleteResults) => {
        if (deleteError) {
          console.error("Error deleting from students_1:", deleteError);
          return res.status(500).json({ error: "Internal Server Error" });
        }

        var transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: "vamsi23499@gmail.com",
            pass: "ycri ldil rcxa sfeq",
          },
        });

        var mailOptions = {
          from: "vamsi23499@gmail.com",
          to: "vamsi23499@gmail.com", //receiverEmail
          subject: "Attendance Manager : We have Approved your registration ",
          html: "<p>Dear student , <br/> We have Approved your registration to the Attendance Manager web application. You can now login to check your attendance and results</p>",
        };

        transporter.sendMail(mailOptions, function (error, info) {
          if (error) {
            console.log(error);
          } else {
            console.log("Email sent: " + info.response);
          }
        });
        const Query1 = pool.query("INSERT INTO attendance VALUES ($1,0,0)", [
          pinnumber,
        ]);
        const Query2 = pool.query(
          "INSERT INTO actualattendance (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query3 = pool.query(
          "INSERT INTO sem1mid1 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query4 = pool.query(
          "INSERT INTO sem1mid2 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query5 = pool.query(
          "INSERT INTO sem1mid3 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query6 = pool.query(
          "INSERT INTO sem3mid1 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query7 = pool.query(
          "INSERT INTO sem3mid2 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query8 = pool.query(
          "INSERT INTO sem4mid1 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query9 = pool.query(
          "INSERT INTO sem4mid2 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query10 = pool.query(
          "INSERT INTO sem5mid1 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query11 = pool.query(
          "INSERT INTO sem5mid2 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query12 = pool.query(
          "INSERT INTO sem6mid1 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query13 = pool.query(
          "INSERT INTO sem6mid2 (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query14 = pool.query(
          "INSERT INTO subjects (pinnumber) VALUES ($1)",
          [pinnumber]
        );
        const Query15 = pool.query("INSERT INTO labs (pinnumber) VALUES ($1)", [
          pinnumber,
        ]);
        res.json({ message: "Data moved and deleted successfully" });
      });
    });
  }
};

const declineusers = async (req, res) => {
  if (!emailSent) {
    const pinnumber = req.body.pinnumber;

    // Fetch email associated with the pin number
    const emailQuery = "SELECT email FROM signupstudents WHERE pinnumber = $1";
    pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
      if (emailError) {
        console.error("Error fetching email:", emailError);
        return res.status(500).json({ error: "Internal Server Error" });
      }

      const receiverEmail = emailResults.rows[0]?.email;

      const deleteQuery = `DELETE FROM signupstudents WHERE pinnumber = $1`;
      pool.query(deleteQuery, [pinnumber], (deleteError, deleteResults) => {
        if (deleteError) {
          console.error("Error deleting from students_1:", deleteError);
          return res.status(500).json({ error: "Internal Server Error" });
        }

        var transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: "vamsi23499@gmail.com",
            pass: "ycri ldil rcxa sfeq",
          },
        });

        var mailOptions = {
          from: "vamsi23499@gmail.com",
          to: "vamsi23499@gmail.com", //receiverEmail,
          subject: "Attendance Manager : We have declined your registration ",
          html: "<p>Dear student , <br/> We have Declined your registration to the Attendance Manager web application. Please register with proper details to for approval .</p>",
        };

        transporter.sendMail(mailOptions, function (error, info) {
          if (error) {
            console.log(error);
          } else {
            console.log("Email sent: " + info.response);
          }
        });

        res.json({ message: "Data deleted successfully" });
      });
    });
  }
};
const deletestudents = async (req, res) => {
  if (!emailSent) {
    const pinnumber = req.body.pinnumber;

    // Fetch email associated with the pin number
    const emailQuery = "SELECT email FROM students WHERE pinnumber = $1";
    pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
      if (emailError) {
        console.error("Error fetching email:", emailError);
        return res.status(500).json({ error: "Internal Server Error" });
      }

      const receiverEmail = emailResults.rows[0]?.email;
      const deleteQuery = `DELETE FROM actualattendance WHERE pinnumber = $1`;
      pool.query(deleteQuery, [pinnumber], (deleteError, deleteResults) => {
        if (deleteError) {
          console.error("Error deleting from students_1:", deleteError);
          return res.status(500).json({ error: "Internal Server Error" });
        }
        const deleteQuery = `DELETE FROM attendance WHERE pinnumber = $1`;
        pool.query(deleteQuery, [pinnumber], (deleteError, deleteResults) => {
          if (deleteError) {
            console.error("Error deleting from students_1:", deleteError);
            return res.status(500).json({ error: "Internal Server Error" });
          }
          const Query3 = pool.query(
            "DELETE FROM sem1mid1 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query4 = pool.query(
            "DELETE FROM sem1mid2 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query5 = pool.query(
            "DELETE FROM sem1mid3 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query6 = pool.query(
            "DELETE FROM sem3mid1 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query7 = pool.query(
            "DELETE FROM sem3mid2 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query8 = pool.query(
            "DELETE FROM sem4mid1 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query9 = pool.query(
            "DELETE FROM sem4mid2 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query10 = pool.query(
            "DELETE FROM sem5mid1 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query11 = pool.query(
            "DELETE FROM sem5mid2 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query12 = pool.query(
            "DELETE FROM sem6mid1 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query13 = pool.query(
            "DELETE FROM sem6mid2 WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query14 = pool.query(
            "DELETE FROM subjects WHERE pinnumber = $1",
            [pinnumber]
          );
          const Query15 = pool.query("DELETE FROM labs WHERE pinnumber = $1", [
            pinnumber,
          ]);

          const deleteQuery = `DELETE FROM students WHERE pinnumber = $1`;
          pool.query(deleteQuery, [pinnumber], (deleteError, deleteResults) => {
            if (deleteError) {
              console.error("Error deleting from students_1:", deleteError);
              return res.status(500).json({ error: "Internal Server Error" });
            }

            var transporter = nodemailer.createTransport({
              service: "gmail",
              auth: {
                user: "vamsi23499@gmail.com",
                pass: "ycri ldil rcxa sfeq",
              },
            });

            var mailOptions = {
              from: "vamsi23499@gmail.com",
              to: "vamsi23499@gmail.com", //receiverEmail,
              subject:
                "Attendance Manager : We have deleted your data from attendance manager ",
              html: "<p>Dear student , <br/> We have Deleted your data from the Attendance Manager web application as you are transffered/releved from APT, KKD. </p>",
            };

            transporter.sendMail(mailOptions, function (error, info) {
              if (error) {
                console.log(error);
              } else {
                console.log("Email sent: " + info.response);
              }
            });

            res.json({ message: "Data deleted successfully" });
          });
        });
      });
    });
  }
};
// Flag to track if the email has been sent
let generatedOTP = null; // Variable to store the generated OTP

const otp = async (req, res) => {
  generatedOTP = Math.floor(1000 + Math.random() * 9000);
  const receiverEmail = req.body.email; // Assuming email is in req.body.email

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "vamsi23499@gmail.com",
        pass: "ycri ldil rcxa sfeq",
      },
    });
    const mailOptions = {
      from: "vamsi23499@gmail.com",
      to: "vamsi23499@gmail.com", //receiverEmail,
      subject:
        "Attendance Manager: Your OTP to login to attendance web application",
      html: `<p>Dear student,<br/>${generatedOTP} is your OTP to login to the attendance web application.</p>`,
    };

    transporter.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to send OTP email" });
      } else {
        console.log("Email sent: " + info.response);
        // Set the flag to true once the email is sent
        emailSent = true;
        // Respond with success message or indicate successful email sending
        res.json({ message: "OTP sent successfully" });
      }
    });
  } catch (error) {
    console.error("Error sending OTP email:", error);
    res.status(500).json({ error: "Failed to send OTP email" });
  }
};

const enteredotp = async (req, res) => {
  const otpEntered = req.body.otp;
  if (generatedOTP !== null) {
    if (otpEntered === String(generatedOTP)) {
      res.json({ match: true });
    } else {
      res.json({ match: false });
    }
  } else {
    res.status(400).json({ error: "OTP don`t match" });
  }
};

const fotp = async (req, res) => {
  try {
    let emailSent = false;

    if (!emailSent) {
      generatedOTP = Math.floor(1000 + Math.random() * 9000);
      const pinnumber = req.body.pinnumber;

      const emailQuery = "SELECT email FROM students WHERE pinnumber = $1";
      pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
        if (emailError) {
          console.error("Error fetching email:", emailError);
          return res.status(500).json({ error: "Internal Server Error" });
        }

        const receiverEmail = emailResults.rows[0]?.email;
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: "vamsi23499@gmail.com",
              pass: "ycri ldil rcxa sfeq",
            },
          });
          const mailOptions = {
            from: "vamsi23499@gmail.com",
            to: "vamsi23499@gmail.com", //receiverEmail,
            subject:
              "Attendance Manager: Your OTP to reset password to attendance web application",
            html: `<p>Dear student,<br/>${generatedOTP} is your OTP to reset password to the attendance web application.</p>`,
          };

          transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
              console.log(error);
              return res
                .status(500)
                .json({ error: "Failed to send OTP email" });
            }
            console.log("Email sent: " + info.response);
            // Set the flag to true once the email is sent
            emailSent = true;
            // Respond with success message or indicate successful email sending
            res.json({ message: "OTP sent successfully" });
          });
        } catch (error) {
          console.error("Error sending OTP email:", error);
          res.status(500).json({ error: "Failed to send OTP email" });
        }
      });
    } else {
      res.json({ message: "Email has already been sent" });
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Unexpected error occurred" });
  }
};
const tfotp = async (req, res) => {
  try {
    let emailSent = false;

    if (!emailSent) {
      generatedOTP = Math.floor(1000 + Math.random() * 9000);
      const pinnumber = req.body.pinnumber;

      const emailQuery = "SELECT email FROM teachers WHERE phonenumber = $1";
      pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
        if (emailError) {
          console.error("Error fetching email:", emailError);
          return res.status(500).json({ error: "Internal Server Error" });
        }

        const receiverEmail = emailResults.rows[0]?.email;
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
              user: "vamsi23499@gmail.com",
              pass: "ycri ldil rcxa sfeq",
            },
          });
          const mailOptions = {
            from: "vamsi23499@gmail.com",
            to: "vamsi23499@gmail.com", //receiverEmail,
            subject:
              "Attendance Manager: Your OTP to reset password to attendance web application",
            html: `<p>Dear student,<br/>${generatedOTP} is your OTP to reset password to the attendance web application.</p>`,
          };

          transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
              console.log(error);
              return res
                .status(500)
                .json({ error: "Failed to send OTP email" });
            }
            console.log("Email sent: " + info.response);
            // Set the flag to true once the email is sent
            emailSent = true;
            // Respond with success message or indicate successful email sending
            res.json({ message: "OTP sent successfully" });
          });
        } catch (error) {
          console.error("Error sending OTP email:", error);
          res.status(500).json({ error: "Failed to send OTP email" });
        }
      });
    } else {
      res.json({ message: "Email has already been sent" });
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Unexpected error occurred" });
  }
};
const changepassword = async (req, res) => {
  const { pinNumber, password, otp, confirmPassword } = req.body;
  try {
    const response = await pool.query(
      `UPDATE students SET password = $1 WHERE pinnumber =$2`,
      [password, pinNumber]
    );
    res.json({ match: true });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ match: false, message: "Error changing password" });
  }
};
const tchangepassword = async (req, res) => {
  const { pinNumber, password, otp, confirmPassword } = req.body;
  try {
    const response = await pool.query(
      `UPDATE teachers SET password = $1 WHERE phonenumber =$2`,
      [password, pinNumber]
    );
    res.json({ match: true });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ match: false, message: "Error changing password" });
  }
};
const fetchdet = async (req, res) => {
  try {
    const { year, branch } = req.body;
    const newuser = await pool.query(
      `
    SELECT pinnumber
    FROM students 
    WHERE branch = $1
    AND pinnumber like $2 || '%' order by pinnumber
    `,
      [branch, year]
    );

    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};
const updateMultipleAttendance = async (req, res) => {
  try {
    const { attendanceData } = req.body;

    // Loop through each item in attendanceData array and update the attendance table
    for (const { pinnumber, present } of attendanceData) {
      await pool.query(
        "UPDATE attendance SET present = present+$1, working = working + 7 WHERE pinnumber = $2",
        [present, pinnumber]
      );
    }

    res.status(200).json({ message: "Attendance updated successfully" });
  } catch (error) {
    console.error("Error updating attendance:", error);
    res.status(500).json({ message: "Error updating attendance" });
  }
};
const absentees = async (req, res) => {
  try {
    const { year, branch } = req.body;
    const pinNumberPattern = `${year}___-${branch}-___`;
    const newuser = await pool.query(
      `
    SELECT * FROM attendance 
    WHERE pinnumber LIKE $1 AND (present * 100.0 / NULLIF(working, 0)) < 65
    ORDER BY pinnumber`,
      [pinNumberPattern]
    );
    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};
const admviewattendance = async (req, res) => {
  try {
    const { year, branch } = req.body;
    const pinNumberPattern = `${year}___-${branch}-___`;
    const newuser = await pool.query(
      `
      SELECT * FROM actualattendance 
      WHERE pinnumber LIKE $1 
      ORDER BY pinnumber`,
      [pinNumberPattern]
    );
    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};
const admviewresults = async (req, res) => {
  try {
    const { year, branch } = req.body.formData;
    const sem = req.body.selectedSemester;
    const mid = req.body.selectedMidExam;
    const sub = req.body.selectedSubject;
    const table = `sem${sem}mid${mid}`;
    const col = `s${sub}`;
    const pinNumberPattern = `${year}___-${branch}-___`;
    const newuser = await pool.query(
      `
    SELECT pinnumber,${col} as per FROM ${table} 
    WHERE pinnumber LIKE $1 
    ORDER BY pinnumber`,
      [pinNumberPattern]
    );
    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};
const admviewresults1 = async (req, res) => {
  try {
    const { year, branch } = req.body.formData;
    const sub = req.body.selectedSubject;
    const col = `s${sub}`;
    const col1 = `t${sub}`;
    const pinNumberPattern = `${year}___-${branch}-___`;
    const newuser = await pool.query(
      `
      SELECT pinnumber,${col} as per,${col1} as mon FROM subjects 
      WHERE pinnumber LIKE $1 
      ORDER BY pinnumber`,
      [pinNumberPattern]
    );
    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};
const admviewresults2 = async (req, res) => {
  try {
    const { year, branch } = req.body.formData;
    const sub = req.body.selectedSubject;
    const col = `s${sub}`;
    const col1 = `t${sub}`;
    const pinNumberPattern = `${year}___-${branch}-___`;
    const newuser = await pool.query(
      `
        SELECT pinnumber,${col} as per,${col1} as mon FROM labs 
        WHERE pinnumber LIKE $1 
        ORDER BY pinnumber`,
      [pinNumberPattern]
    );
    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};
const monthlyf = async (req, res) => {
  try {
    const { year, branch } = req.body;
    const pinNumberPattern = `${year}___-${branch}-___`;
    const newuser = await pool.query(
      `
      SELECT * FROM attendance 
      WHERE pinnumber LIKE $1 
      ORDER BY pinnumber`,
      [pinNumberPattern]
    );
    if (newuser.rows.length === 0) {
      res.status(404).json("NO MATCHING USERS");
    } else {
      res.status(200).json(newuser.rows);
    }
  } catch (error) {
    console.error("Error retrieving users:", error);
    res.status(500).json("Error retrieving users");
  }
};

const monthlys = async (req, res) => {
  try {
    const { attendanceData } = req.body;
    for (const { pinnumber } of attendanceData) {
      await pool.query(
        `UPDATE attendance SET present = 0, working = 0 WHERE pinnumber = $1`,
        [pinnumber]
      );
    }
    for (const { pinnumber, present } of attendanceData) {
      await pool.query(
        `UPDATE actualattendance
        SET
            m1 = CASE WHEN m1 IS NULL THEN $1 ELSE m1 END,
            m2 = CASE WHEN m1 IS NOT NULL AND m2 IS NULL THEN $1 ELSE m2 END,
            m3 = CASE WHEN m2 IS NOT NULL AND m3 IS NULL THEN $1 ELSE m3 END,
            m4 = CASE WHEN m3 IS NOT NULL AND m4 IS NULL THEN $1 ELSE m4 END,
          m5 = CASE WHEN m4 IS NOT NULL AND m5 IS NULL THEN $1 ELSE m5 END,
            m6 = CASE WHEN m5 IS NOT NULL AND m6 IS NULL THEN $1 ELSE m6 END,
            m7 = CASE WHEN m6 IS NOT NULL AND m7 IS NULL THEN $1 ELSE m7 END,
          m8 = CASE WHEN m7 IS NOT NULL AND m8 IS NULL THEN $1 ELSE m8 END,
            m9 = CASE WHEN m8 IS NOT NULL AND m9 IS NULL THEN $1 ELSE m9 END,
            m10 = CASE WHEN m9 IS NOT NULL AND m10 IS NULL THEN $1 ELSE m10 END,
          m11 = CASE WHEN m10 IS NOT NULL AND m11 IS NULL THEN $1 ELSE m11 END,
            m12 = CASE WHEN m11 IS NOT NULL AND m12 IS NULL THEN $1 ELSE m12 END,
            m13 = CASE WHEN m12 IS NOT NULL AND m13 IS NULL THEN $1 ELSE m13 END,
            m14 = CASE WHEN m13 IS NOT NULL AND m14 IS NULL THEN $1 ELSE m14 END,
          m15 = CASE WHEN m14 IS NOT NULL AND m15 IS NULL THEN $1 ELSE m15 END,
            m16 = CASE WHEN m15 IS NOT NULL AND m16 IS NULL THEN $1 ELSE m16 END,
            m17 = CASE WHEN m16 IS NOT NULL AND m17 IS NULL THEN $1 ELSE m17 END,
          m18 = CASE WHEN m17 IS NOT NULL AND m18 IS NULL THEN $1 ELSE m18 END,
            m19 = CASE WHEN m18 IS NOT NULL AND m19 IS NULL THEN $1 ELSE m19 END,
            m20 = CASE WHEN m19 IS NOT NULL AND m20 IS NULL THEN $1 ELSE m20 END,
          m21 = CASE WHEN m20 IS NOT NULL AND m21 IS NULL THEN $1 ELSE m21 END,
          m22 = CASE WHEN m21 IS NOT NULL AND m22 IS NULL THEN $1 ELSE m22 END,
            m23 = CASE WHEN m22 IS NOT NULL AND m23 IS NULL THEN $1 ELSE m23 END,
            m24 = CASE WHEN m23 IS NOT NULL AND m24 IS NULL THEN $1 ELSE m24 END,
          m25 = CASE WHEN m24 IS NOT NULL AND m25 IS NULL THEN $1 ELSE m25 END,
            m26 = CASE WHEN m25 IS NOT NULL AND m26 IS NULL THEN $1 ELSE m26 END,
            m27 = CASE WHEN m26 IS NOT NULL AND m27 IS NULL THEN $1 ELSE m27 END,
          m28 = CASE WHEN m27 IS NOT NULL AND m28 IS NULL THEN $1 ELSE m28 END,
            m29 = CASE WHEN m28 IS NOT NULL AND m29 IS NULL THEN $1 ELSE m29 END,
            m30 = CASE WHEN m29 IS NOT NULL AND m30 IS NULL THEN $1 ELSE m30 END,
          m31 = CASE WHEN m30 IS NOT NULL AND m31 IS NULL THEN $1 ELSE m31 END,
          m32 = CASE WHEN m31 IS NOT NULL AND m32 IS NULL THEN $1 ELSE m32 END,
            m33 = CASE WHEN m32 IS NOT NULL AND m33 IS NULL THEN $1 ELSE m33 END,
            m34 = CASE WHEN m33 IS NOT NULL AND m34 IS NULL THEN $1 ELSE m34 END,
          m35 = CASE WHEN m34 IS NOT NULL AND m35 IS NULL THEN $1 ELSE m35 END,
            m36 = CASE WHEN m35 IS NOT NULL AND m36 IS NULL THEN $1 ELSE m36 END
        WHERE pinnumber = $2;`,
        [present, pinnumber]
      );
    }

    res.status(200).json({ message: "Attendance updated successfully" });
  } catch (error) {
    console.error("Error updating attendance:", error);
    res.status(500).json({ message: "Error updating attendance" });
  }
};

const getprint = async (req, res) => {
  const pinnumber = req.body.pinNumber;
  try {
    const user = await pool.query(
      "SELECT * FROM students WHERE pinnumber = $1",
      [pinnumber]
    );
    if (user.rows.length === 0) {
      res.status(404).json("NULL USERS");
    } else {
      res.status(200).json(user.rows);
    }
  } catch (error) {
    console.error("Error retrieving user:", error);
    res.status(500).json("Error retrieving user");
  }
};

const yearlyemail = async (req, res) => {
  if (!emailSent) {
    const pinnumber = req.body.nameToDelete;
    const sem = req.body.sem;
    const per = req.body.per;
    let feeMessage = "";

    if (per < 65) {
      feeMessage = "the student will be detained.";
    } else if (per >= 65 && per <= 75) {
      feeMessage = "requires the payment of a condonation fee of 2003 rupees.";
    }
    const emailQuery = "SELECT * FROM students WHERE pinnumber = $1";
    pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
      if (emailError) {
        console.error("Error fetching email:", emailError);
        return res.status(500).json({ error: "Internal Server Error" });
      }
      const stuname = emailResults.rows[0]?.name;
      const receiverEmail = emailResults.rows[0]?.email; // Assuming email is retrieved properly
      const stubranch = emailResults.rows[0]?.branch;

      var transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "vamsi23499@gmail.com",
          pass: "ycri ldil rcxa sfeq",
        },
      });

      var mailOptions = {
        from: "vamsi23499@gmail.com",
        to: "vamsi23499@gmail.com", //receiverEmail
        subject: `Email Regarding ${stuname}'s (PIN:${pinnumber}) Attendance at Andhra Polytechnic Kakinad`,
        html: `
         <!DOCTYPE html>
         <html lang="en">
         <head>
           <meta charset="UTF-8">
           <title> </title>
           <style>
             /* Define your CSS styles here */
             .letter {
               font-family: Arial, sans-serif;
               line-height: 1.5;
               margin: 20px;
             }
             .header {
               text-align: right;
             }
             .greeting {
               margin-bottom: 20px;
             }
           </style>
           
         </head>
         <body>
           <div class="letter">
             <div class="content">
               <div class="greeting">
                 <p>Sir / Madam ,</p>
                 
                 This is to bring to your attention the attendance record of ${stuname},
                 who is enrolled with Pin Number ${pinnumber} to semester${sem} of ${stubranch} at Andhra Polytechnic , Kakinada.
                 Student's attendance percentage is ${per}%. 
                 <b>I wish to inform you that if a student has fallen below the 
                 expected annual attendance threshold of 65%, As per policy of SBTET, ${feeMessage}</b>
                 Thank you for your attention to this matter.
                 A post regarding the same will also be sent to your address.
               </div>
               
             </div>
             <div class="footer">
               <p>With regards,</p>
               <p>Classs Teacher</p>
               <p>${stubranch}</p>
               <p>ANDHRA POLYTECHNIC, KAKINADA</p>
               <p>Cell:09912342010</p>
             </div>
           </div>
         </body>
               </html>`,
      };

      transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
          console.log(error);
        } else {
          console.log("Email sent: " + info.response);
        }
      });
    });
  }
};

const absemail = async (req, res) => {
  if (!emailSent) {
    const pinnumber = req.body.nameToDelete;
    const per = req.body.per;

    const emailQuery = "SELECT * FROM students WHERE pinnumber = $1";
    pool.query(emailQuery, [pinnumber], (emailError, emailResults) => {
      if (emailError) {
        console.error("Error fetching email:", emailError);
        return res.status(500).json({ error: "Internal Server Error" });
      }
      const stuname = emailResults.rows[0]?.name;
      const receiverEmail = emailResults.rows[0]?.email; // Assuming email is retrieved properly
      const stubranch = emailResults.rows[0]?.branch;

      var transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "vamsi23499@gmail.com",
          pass: "ycri ldil rcxa sfeq",
        },
      });

      var mailOptions = {
        from: "vamsi23499@gmail.com",
        to: "vamsi23499@gmail.com", //receiverEmail
        subject: `Concerns Regarding ${stuname}'s (PIN:${pinnumber}) Attendance at Andhra Polytechnic Kakinad`,
        html: `
         <!DOCTYPE html>
         <html lang="en">
         <head>
           <meta charset="UTF-8">
           <title> </title>
           <style>
             /* Define your CSS styles here */
             .letter {
               font-family: Arial, sans-serif;
               line-height: 1.5;
               margin: 20px;
             }
             .header {
               text-align: right;
             }
             .greeting {
               margin-bottom: 20px;
             }
           </style>
           
         </head>
         <body>
           <div class="letter">
             <div class="content">
               <div class="greeting">
                 <p>Sir / Madam ,</p>
                 
                 This is to bring to your attention the attendance record of ${stuname},
                 who is enrolled with Pin Number ${pinnumber} to ${stubranch} at Andhra Polytechnic , Kakinada.
                 Upon reviewing the attendance records for the past month, it has been observed that 
                 Student's attendance percentage is ${per}%. This has fallen below the expected threshold of 65%.
                 <b>I wish to inform you that if a student has fallen below the 
                 expected annual attendance threshold of 65% , As per policy of SBTET,the student will be 'detained.'
                 if a student attendance is between 65% and 75%, requires the payment of a condonation fee.</b>
                 A post regarding the same will also be sent to your address.
               </div>
               
             </div>
             <div class="footer">
               <p>With regards,</p>
               <p>Classs Teacher</p>
               <p>${stubranch}</p>
               <p>ANDHRA POLYTECHNIC, KAKINADA</p>
               <p>Cell:09912342010</p>
             </div>
           </div>
         </body>
               </html>`,
      };

      transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
          console.log(error);
        } else {
          console.log("Email sent: " + info.response);
        }
      });
    });
  }
};
const transferatt = async (req, res) => {
  if (!emailSent) {
    const pinnumber = req.body.pinnumber;
    const per = req.body.per;
    const response = await pool.query(
      `UPDATE actualattendance SET m1 = $1 , m2 = $1 , m3 = $1 , m4 = $1 , m5 = $1 , m6 = $1 , m7 = $1 , m8 = $1 , m9 = $1 , m10 = $1 , m11 = $1 , m12 = $1 WHERE pinnumber =$2`,
      [per, pinnumber]
    );
  }
};

const updateMidmarks = async (req, res) => {
  try {
    const { attendanceData, sem, mid, sub } = req.body;
    const table = `sem${sem}mid${mid}`;
    const col = `s${sub}`;

    for (const { pinnumber, present } of attendanceData) {
      const query = `UPDATE ${table} SET ${col} = $1 WHERE pinnumber = $2 AND ${col} IS NULL;`;
      await pool.query(query, [present, pinnumber]);
    }

    res.status(200).json({ message: "results updated successfully" });
  } catch (error) {
    console.error("Error updating results:", error);
    res.status(500).json({ message: "Error updating results" });
  }
};
const updatesemmarks1 = async (req, res) => {
  try {
    const { attendanceData, sem, sub, mon } = req.body;
    const col = `s${sub}`;
    const col1 = `t${sub}`;

    for (const { pinnumber, present } of attendanceData) {
      const query = `UPDATE subjects SET ${col} = $1,${col1} = $2 WHERE pinnumber = $3 AND (${col} IS NULL OR ${col} < 35);`;
      await pool.query(query, [present, mon, pinnumber]);
    }

    res.status(200).json({ message: "results updated successfully" });
  } catch (error) {
    console.error("Error updating results:", error);
    res.status(500).json({ message: "Error updating results" });
  }
};
const updatesemmarks2 = async (req, res) => {
  try {
    const { attendanceData, sem, sub, mon } = req.body;
    const col = `s${sub}`;
    const col1 = `t${sub}`;

    for (const { pinnumber, present } of attendanceData) {
      const query = `UPDATE labs SET ${col} = $1,${col1} = $2 WHERE pinnumber = $3 AND (${col} IS NULL OR ${col} < 50);`;
      await pool.query(query, [present, mon, pinnumber]);
    }

    res.status(200).json({ message: "results updated successfully" });
  } catch (error) {
    console.error("Error updating results:", error);
    res.status(500).json({ message: "Error updating results" });
  }
};
const getMidmarks = async (req, res) => {
  try {
    const { pinnumber, sem, mid } = req.body;
    const table = `sem${sem}mid${mid}`;
    const user = await pool.query(
      `SELECT * FROM ${table} WHERE pinnumber = $1`,
      [pinnumber]
    );

    if (user.rows.length === 0) {
      res.status(404).json("User not found");
    } else {
      res.status(200).json(user.rows[0]);
    }
  } catch (error) {
    console.error("Error fetching results:", error);
    res.status(500).json({ message: "Error fetching results" });
  }
};
const getstusemmarks1 = async (req, res) => {
  try {
    const { pinnumber } = req.body;
    const user = await pool.query(
      `SELECT * FROM subjects WHERE pinnumber = $1`,
      [pinnumber]
    );

    if (user.rows.length === 0) {
      res.status(404).json("User not found");
    } else {
      res.status(200).json(user.rows[0]);
    }
  } catch (error) {
    console.error("Error fetching results:", error);
    res.status(500).json({ message: "Error fetching results" });
  }
};

const getstusemmarks2 = async (req, res) => {
  try {
    const { pinnumber } = req.body;
    const user = await pool.query(`SELECT * FROM labs WHERE pinnumber = $1`, [
      pinnumber,
    ]);

    if (user.rows.length === 0) {
      res.status(404).json("User not found");
    } else {
      res.status(200).json(user.rows[0]);
    }
  } catch (error) {
    console.error("Error fetching results:", error);
    res.status(500).json({ message: "Error fetching results" });
  }
};

module.exports = {
  signup,
  login,
  adminlogin,
  verifyusers,
  absentees,
  approveusers,
  getMidmarks,
  declineusers,
  admviewresults1,
  admviewresults2,
  transferatt,
  updateMultipleAttendance,
  otp,
  enteredotp,
  getstuattendance,
  fotp,
  tfotp,
  getstusemmarks1,
  getstusemmarks2,
  updatesemmarks1,
  updatesemmarks2,
  admviewresults,
  tchangepassword,
  changepassword,
  fetchdet,
  getprint,
  monthlyf,
  yearlyemail,
  monthlys,
  absemail,
  admviewattendance,
  deletestudents,
  updateMidmarks,
};

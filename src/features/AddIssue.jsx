import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAddIssueMutation } from "../server/userApi";

const ReportIssue = () => {
  const [addIssue] = useAddIssueMutation();

  const userId = window.localStorage.getItem("userId");

  // Validation Schema
  const validationSchema = Yup.object({
    issue_name: Yup.string().required(
      "Issue title is required"
    ),

    issue_description: Yup.string()
      .required("Description is required")
      .max(500, "Maximum 500 characters"),
       issue_address: Yup.string()
      .required("Description is required")
      .max(500, "Maximum 500 characters"),
  });

  // Formik
  const formik = useFormik({
    initialValues: {
      issue_name: "",
      issue_description: "",
      issue_address:"",
      issue_image:null,

    },

    validationSchema,

    onSubmit: async (
      values,
      { resetForm }
    ) => {
      try {
        const formData = new FormData();

        formData.append(
          "issue_name",
          values.issue_name
        );

        formData.append(
          "issue_description",
          values.issue_description
        );

        formData.append(
          "userId",
          userId
        );
formData.append(
          "issue_address",
          values.issue_address
        );
        formData.append(
          "issue_image",
          values.issue_image
        );
      
        

        const res = await addIssue(
          formData
        )

        console.log(res);

        alert(
          "Issue Submitted Successfully"
        );

        resetForm();
      

      } catch (err) {
        console.log(err);
        alert(
          "Failed to submit issue"
        );
      }
    },
  });

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <button style={styles.topBtn}>
          Report an Issue Page
        </button>

        <div style={styles.header}>
          <h2>Report an Issue</h2>

          <p style={styles.breadcrumb}>
            Home / Report an Issue
          </p>
        </div>

        <h3 style={styles.sectionTitle}>
          Issue Details
        </h3>

        <form onSubmit={formik.handleSubmit}>
          {/* Issue Title */}
          <div style={styles.formGroup}>
            <label>Issue Title</label>

            <input
              type="text"
              name="issue_name"
              placeholder="Enter issue title"
              value={
                formik.values.issue_name
              }
              onChange={
                formik.handleChange
              }
              onBlur={
                formik.handleBlur
              }
              style={styles.input}
            />

            {formik.touched
              .issue_name &&
              formik.errors
                .issue_name && (
                <small style={styles.error}>
                  {
                    formik.errors
                      .issue_name
                  }
                </small>
              )}
          </div>
          

          {/* Description */}
          <div style={styles.formGroup}>
            <label>Description</label>

            <textarea
              name="issue_description"
              placeholder="Describe the issue in detail..."
              value={
                formik.values
                  .issue_description
              }
              onChange={
                formik.handleChange
              }
              onBlur={
                formik.handleBlur
              }
              style={styles.textarea}
              maxLength={500}
            />

            <small>
              {
                formik.values
                  .issue_description
                  .length
              }
              /500
            </small>

            {formik.touched
              .issue_description &&
              formik.errors
                .issue_description && (
                <small style={styles.error}>
                  {
                    formik.errors
                      .issue_description
                  }
                </small>
              )}
          </div>
           <div style={styles.formGroup}>
            <label>Issue Address</label>

            <input
              type="text"
              name="issue_address"
              placeholder="Enter issue address"
              value={
                formik.values.issue_address
              }
              onChange={
                formik.handleChange
              }
              onBlur={
                formik.handleBlur
              }
              style={styles.input}
            />

            {formik.touched
              .issue_address &&
              formik.errors
                .issue_address && (
                <small style={styles.error}>
                  {
                    formik.errors
                      .issue_address
                  }
                </small>
              )}
          </div>

          {/* Upload Image */}
          <div style={styles.formGroup}>
            <label>Add Photos</label>

            <div style={styles.uploadBox}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {

            formik.setFieldValue(
              "issue_image",
              e.currentTarget.files[0]
            );
          }}
              />

              <p>
                Click to upload or drag
                and drop
              </p>

              <small>
                PNG, JPG up to 5MB
              </small>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            style={styles.submitBtn}
          >
            Submit Complaint
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;

const styles = {
  body: {
    minHeight: "100vh",
    background: "#f4f6f9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  container: {
    width: "380px",
    background: "#fff",
    borderRadius: "14px",
    padding: "20px",
    boxShadow:
      "0 4px 10px rgba(0,0,0,0.1)",
  },

  topBtn: {
    background: "#1e5eff",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  header: {
    marginBottom: "20px",
  },

  breadcrumb: {
    color: "gray",
    fontSize: "13px",
    marginTop: "5px",
  },

  sectionTitle: {
    marginBottom: "15px",
  },

  formGroup: {
    marginBottom: "18px",
    display: "flex",
    flexDirection: "column",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    marginTop: "8px",
    outline: "none",
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    marginTop: "8px",
    minHeight: "100px",
    resize: "none",
    outline: "none",
  },

  uploadBox: {
    border:
      "2px dashed #c7d2fe",
    borderRadius: "10px",
    padding: "25px",
    textAlign: "center",
    cursor: "pointer",
    marginTop: "8px",
  },

  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "#1e5eff",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },

  error: {
    color: "red",
    marginTop: "5px",
    fontSize: "12px",
  },
};
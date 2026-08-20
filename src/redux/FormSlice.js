import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    form: {
        firstName: "",
        lastName: "",
        email: "",
        confirmEmail: "",
        phone: "",
        dob: "",

        country: "",
        state: "",
        city: "",
        postcode: "",
        address1: "",
        address2: "",

        employmentType: "",
        companyName: "",
        designation: "",
        salary: "",
        startDate: "",
        endDate: "",
        contractEndDate: "",
        businessName: "",
        businessRegistrationNumber: "",
    },

    step: 0,
    errors: {},
    saveStatus: "Saved",
    submitting: false,
    submitStatus: "",
};

const formSlice = createSlice({
    name: "form",
    initialState,

    reducers: {
        updateField: (state, action) => {
            const { name, value } = action.payload;

            state.form[name] = value;
            delete state.errors[name];
            state.saveStatus = "Saving...";
        },

        setStep: (state, action) => {
            state.step = action.payload;
        },

        setErrors: (state, action) => {
            state.errors = action.payload;
        },

        setSaveStatus: (state, action) => {
            state.saveStatus = action.payload;
        },

        setSubmitting: (state, action) => {
            state.submitting = action.payload;
        },

        setSubmitStatus: (state, action) => {
            state.submitStatus = action.payload;
        },

        restoreForm: (state, action) => {
            state.form = action.payload.form;
            state.step = action.payload.step || 0;
        },
    },
});

export const {
    updateField,
    setStep,
    setErrors,
    setSaveStatus,
    setSubmitting,
    setSubmitStatus,
    restoreForm,
} = formSlice.actions;

export default formSlice.reducer;
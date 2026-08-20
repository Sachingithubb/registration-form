import axios from "axios";

const API = "https://jsonplaceholder.typicode.com";

export const getForm = async () => {
    const response = await axios.get(
        `${API}/posts/1`
    );

    return response.data;
};

export const saveForm = async (form, step) => {
    const response = await axios.put(
        `${API}/posts/1`,
        {
            id: 1,
            title: "Registration Form",
            body: JSON.stringify({
                form,
                step,
            }),
            userId: 1,
        }
    );

    return response.data;
};

export const submitForm = async (form) => {
    const response = await axios.post(
        `${API}/posts`,
        {
            title: "Registration Form",
            body: JSON.stringify(form),
            userId: 1,
        }
    );

    return response.data;
};
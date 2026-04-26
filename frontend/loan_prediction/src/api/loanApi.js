import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

export const predictLoan = async (formData) => {
  const payload = {
    Gender:            formData.Gender,
    Married:           formData.Married,
    Dependents:        formData.Dependents,
    Education:         formData.Education,
    Self_Employed:     formData.Self_Employed,
    ApplicantIncome:   parseInt(formData.ApplicantIncome, 10),
    CoapplicantIncome: parseFloat(formData.CoapplicantIncome),
    LoanAmount:        parseFloat(formData.LoanAmount),
    Loan_Amount_Term:  parseFloat(formData.Loan_Amount_Term),
    Credit_History:    parseFloat(formData.Credit_History),  // "1.0" → 1.0 float
    Property_Area:     formData.Property_Area,
  }
  const { data } = await api.post('/predict', payload)
  return data
}
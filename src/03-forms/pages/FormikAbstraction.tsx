import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import '../styles/styles.css';
import {MyCheckbox, MySelect, MyTextInput} from '../components';

export const FormikAbstraction = () => {

  return (
    <div>
      <h1>Formik Abstraction</h1>

      <Formik
        initialValues = {{
            firstName:'',
            lastName:'',
            email:'',
            terms: false,
            jobType: '',
        }}
        onSubmit={(values)=> {
          console.log(values);
        }}
        validationSchema={Yup.object({
            firstName: Yup.string()
                            .max(15, 'Debe tener 15 caracteres o menos')
                            .required('Requerido'),
            lastName: Yup.string()
                            .max(15, 'Debe tener 10 caracteres o menos')
                            .required('Requerido'),
            email: Yup.string()
                            .nullable()
                            .email('Ec correo no tiene un formato valido')
                            .required('Requerido'),
            terms: Yup.boolean()
                            .oneOf([true], 'Debe aceptar las condiciones'),
            jobType: Yup.string()
                            .notOneOf(['it-jr'], 'Opcion no permitida')
                            .required('Requerido')
          }
        )}>
        
        {
          (formik) => (
            <Form>
              <MyTextInput 
                label='First Name' 
                name='firstName'
                placeholder='Juan'
              />
              <MyTextInput 
                label='Last Name' 
                name='lastName'
                placeholder='Blanco'
              />
              <MyTextInput 
                label='Email' 
                name='email'
                placeholder='john@gmail.com'
                type='email'
              />
              <MySelect label="Job Type" name="jobType">
                <option value="">Pick something</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="it-senior">IT Senior</option>
                <option value="it-jr">IT Junior</option>
              </MySelect>   

              <MyCheckbox label='Terms & Conditions' name='terms'/>    

              <button type='submit'>Submit</button>
            </Form>
          )
        }
      </Formik>

      
    </div>
  )
}

export default FormikAbstraction

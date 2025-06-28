import React from 'react';
import Button from '@mui/material/Button';
import { makePaymentForIRBA } from '@/lib/axiosApiServices';
import { buttonStyle } from '../TextFieldStyle';

function PaymentForIRBA(props) {
  const paymentForCourse = async () => {
    let data = {
      // messageType: '0100',
      // serviceId: 'IIQA001',
      // orderId: '',
      // userId: '006a9c32-1ee4-4f47-9f54-d58885505d7d',
      // transactionAmount: '1000.00',
      // additionalField1: '',
      // additionalField2: '',
      // additionalField3: '',
      // additionalField5: '',
    };

    try {
      const response = await makePaymentForIRBA(data);

      if (response) {
        const form = document.createElement('form');
        form.method = 'post';
        form.action = `https://pilot.surepay.ndml.in/SurePayPayment/sp/processRequest`;

        const key = Object.keys(response?.data)[0];
        const payload = response?.data?.[key];

        console.log('payload -> ', payload);
        console.log('payload.orderId -> ', payload.orderId);

        form.appendChild(
          Object.assign(document.createElement('input'), {
            type: 'hidden',
            name: 'checksum',
            id: 'checksum',
            value: key,
          }),
        );

        Object.entries(payload).forEach(([key, value]) => {
          console.log(key, value);
          const input = document.createElement('input');
          input.type = 'text';
          input.name = key;
          input.id = key;
          input.value = value;
          input.setAttribute('value', value);
          form.appendChild(input);
        });

        console.log(form.outerHTML);

        document.body.appendChild(form);
        form.submit();
      }
    } catch (error) {
      console.error('Payment request failed:', error);
      // Optionally show error to user
    } finally {
      console.log('Payment flow attempted.');
      // Optionally cleanup or reset loading states
    }
  };

  return (
    <>
      <Button
        onClick={() => paymentForCourse()}
        variant="contained"
        color="primary"
        sx={buttonStyle}
      >
        Make Payment
      </Button>
    </>
  );
}
export default PaymentForIRBA;

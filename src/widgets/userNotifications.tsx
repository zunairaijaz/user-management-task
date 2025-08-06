import { notification } from 'antd';

export const SuccessNotification = (message: string, description: string) => {
	setTimeout(() => {
		notification.success({
		  message,
		  description,
		  placement: 'topRight',
		  duration: 3,
		});
	  }, 1000);	  
};

export const ErrorNotification = (message: string, description: string) => {
  notification.error({
    message,
	description,
	placement: 'topRight',
	duration: 3,
  });
};
import { useState } from 'react';

import { Button, Form, Input, type FormProps, message } from 'antd';

import { AuthApi } from '../../api/auth';

type FieldType = {
  username: string;
  password: string;
};

export const LoginForm = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);

  const handleLogin: FormProps<FieldType>['onFinish'] = async (value) => {
    setLoading(true);

    try {
      const { token } = await AuthApi.login({
        username: value.username,
        password: value.password,
      });

      console.log('Login success, token:', token);
    } catch (err: unknown) {
      if (err instanceof Error) {
        messageApi.error(err.message);
      } else {
        messageApi.error('Unknown error occured');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {contextHolder}
      <Form
        form={form}
        onFinish={handleLogin}
        layout="vertical"
        disabled={loading}>
        <Form.Item<FieldType>
          label="Username"
          required
          name="username"
          rules={[{ required: true, message: 'Username required' }]}>
          <Input />
        </Form.Item>
        <Form.Item<FieldType>
          label="Password"
          required
          rules={[{ required: true, message: 'Password required' }]}
          name="password">
          <Input.Password />
        </Form.Item>

        <Button
          className="w-full"
          type="primary"
          htmlType="submit"
          loading={loading}>
          Login
        </Button>
      </Form>
    </>
  );
};

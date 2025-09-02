import { Button, Form, Input } from 'antd';

import { requiredRules } from '../../../utils/validators';

export const ContactPersonForm = () => {
  const [form] = Form.useForm();

  const handleSubmit = (v: unknown) => {
    console.log(v);
  };

  return (
    <>
      <div className="mb-12 mt-6">
        <h1 className="text-[21px] text-center">Contact Person</h1>
        <p className="text-[8px] text-center font-zzz_system text-nicole-pink">
          Contact Person
        </p>
      </div>

      <Form
        className="max-w-xl !mx-auto"
        form={form}
        onFinish={handleSubmit}
        layout="vertical"
        requiredMark="optional">
        <Form.Item
          label="Name"
          name="contact_person_name"
          required
          rules={[requiredRules]}>
          <Input placeholder="e.g.: Alice" />
        </Form.Item>

        <Form.Item label="Email" name="contact_person_email">
          <Input placeholder="e.g.: alice@hexenzirkel.co" />
        </Form.Item>

        <Form.Item
          label="Phone Number"
          name="contact_person_phone"
          required
          rules={[requiredRules]}>
          <Input placeholder="e.g.: 8123123123" addonBefore="+62" />
        </Form.Item>

        <div className="flex items-center gap-4 justify-end">
          <Button className="max-w-32 w-full" htmlType="submit" type="default">
            Back
          </Button>
          <Button className="max-w-32 w-full" htmlType="submit" type="primary">
            Next
          </Button>
        </div>
      </Form>
    </>
  );
};

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Form, Input, Modal, Select } from 'antd';
import type { ContestVideo, ThemeId, VideoRank } from '../data/contestData';
import { CONTEST_THEMES } from '../data/contestData';
import { extractYouTubeId } from '../utils/youtube';

interface AddVideoModalProps {
  open: boolean;
  defaultThemeId: ThemeId;
  onCancel: () => void;
  onAdd: (video: ContestVideo) => void;
}

interface FormValues {
  themeId: ThemeId;
  rank: VideoRank;
  title: string;
  author: string;
  studentId?: string;
  className?: string;
  youtubeUrl: string;
  summary: string;
  awardNote?: string;
}

export const AddVideoModal: React.FC<AddVideoModalProps> = ({
  open,
  defaultThemeId,
  onCancel,
  onAdd,
}) => {
  const { t } = useTranslation();
  const [form] = Form.useForm<FormValues>();

  const handleOk = async () => {
    const values = await form.validateFields();
    const newVideo: ContestVideo = {
      id: `custom-${Date.now()}`,
      themeId: values.themeId,
      rank: values.rank,
      title: values.title.trim(),
      author: values.author.trim(),
      studentId: values.studentId?.trim() || undefined,
      className: values.className?.trim() || undefined,
      youtubeUrl: values.youtubeUrl.trim(),
      summary: values.summary.trim(),
      awardNote: values.awardNote?.trim() || undefined,
    };
    onAdd(newVideo);
    form.resetFields();
  };

  return (
    <Modal
      title={t('modal.title')}
      open={open}
      onOk={handleOk}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      okText={t('modal.okText')}
      cancelText={t('modal.cancelText')}
      okButtonProps={{
        style: { backgroundColor: '#28509e', borderColor: '#28509e', fontWeight: 600 },
      }}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          themeId: defaultThemeId,
          rank: 'participant' as VideoRank,
        }}
      >
        <Form.Item
          name="themeId"
          label={t('modal.themeLabel')}
          rules={[{ required: true, message: t('modal.themeRequired') }]}
        >
          <Select
            options={CONTEST_THEMES.map((theme) => ({
              value: theme.id,
              label: `${t(`themes.${theme.id}.orderLabel`)}: ${t(`themes.${theme.id}.title`)}`,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="rank"
          label={t('modal.rankLabel')}
          rules={[{ required: true, message: t('modal.rankRequired') }]}
        >
          <Select
            options={[
              { value: 'top1', label: t('modal.rankTop1') },
              { value: 'top2', label: t('modal.rankTop2') },
              { value: 'top3', label: t('modal.rankTop3') },
              { value: 'participant', label: t('modal.rankParticipant') },
            ]}
          />
        </Form.Item>

        <Form.Item
          name="youtubeUrl"
          label={t('modal.youtubeLabel')}
          rules={[
            { required: true, message: t('modal.youtubeRequired') },
            {
              validator: (_, value: string) => {
                if (!value || extractYouTubeId(value)) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error(t('modal.youtubeInvalid')));
              },
            },
          ]}
        >
          <Input placeholder="https://www.youtube.com/watch?v=..." />
        </Form.Item>

        <Form.Item
          name="title"
          label={t('modal.titleLabel')}
          rules={[{ required: true, message: t('modal.titleRequired') }]}
        >
          <Input placeholder={t('modal.titlePlaceholder')} />
        </Form.Item>

        <Form.Item
          name="author"
          label={t('modal.authorLabel')}
          rules={[{ required: true, message: t('modal.authorRequired') }]}
        >
          <Input placeholder={t('modal.authorPlaceholder')} />
        </Form.Item>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Form.Item name="studentId" label={t('modal.studentIdLabel')}>
            <Input placeholder={t('modal.studentIdPlaceholder')} />
          </Form.Item>
          <Form.Item name="className" label={t('modal.classLabel')}>
            <Input placeholder={t('modal.classPlaceholder')} />
          </Form.Item>
        </div>

        <Form.Item
          name="summary"
          label={t('modal.summaryLabel')}
          rules={[{ required: true, message: t('modal.summaryRequired') }]}
        >
          <Input.TextArea rows={3} placeholder={t('modal.summaryPlaceholder')} />
        </Form.Item>

        <Form.Item name="awardNote" label={t('modal.awardLabel')}>
          <Input placeholder={t('modal.awardPlaceholder')} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

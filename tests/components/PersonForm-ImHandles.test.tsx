import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import PersonForm from '../../components/PersonForm';
import enMessages from '../../locales/en.json';
import { createPersonSchema, updatePersonSchema } from '@/lib/validations';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

vi.mock('sonner', () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock('@/components/SearchIndexProvider', () => ({
  useSearchIndex: () => ({ refreshIndex: vi.fn(), search: vi.fn(), isReady: false }),
}));

const defaultProps = {
  groups: [],
  relationshipTypes: [{ id: 'rt-1', label: 'Friend', color: null }],
  dateFormat: 'MDY' as const,
  defaultReminderLeadDays: 0,
};

const person = {
  id: 'person-1',
  name: 'Ada',
  surname: null,
  middleName: null,
  secondLastName: null,
  nickname: null,
  prefix: null,
  suffix: null,
  organization: null,
  jobTitle: null,
  lastContact: null,
  notes: null,
  relationshipToUserId: 'rt-1',
  groups: [],
  imHandles: [
    { id: 'im-1', protocol: 'telegram', handle: '@ada' },
    { id: 'im-2', protocol: 'xmpp', handle: 'ada@jabber.org' },
  ],
};

function renderForm(props: Partial<React.ComponentProps<typeof PersonForm>>) {
  return render(
    <NextIntlClientProvider locale="en" messages={enMessages}>
      <PersonForm {...defaultProps} mode="edit" {...props} />
    </NextIntlClientProvider>
  );
}

function imSection() {
  const label = screen.getByText('Instant Messaging');
  return within(label.parentElement?.parentElement as HTMLElement);
}

describe('PersonForm IM handles', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ person: { id: 'person-1' } }),
    });
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  async function submit(user: ReturnType<typeof userEvent.setup>, button: string) {
    await user.click(screen.getByRole('button', { name: button }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    return JSON.parse(fetchMock.mock.calls[0][1].body);
  }

  it('shows stored handles, including protocols outside the list', () => {
    renderForm({ person });

    expect(imSection().getByText('Telegram')).toBeInTheDocument();
    expect(imSection().getByText('@ada')).toBeInTheDocument();
    expect(imSection().getByText('xmpp')).toBeInTheDocument();
    expect(imSection().getByText('ada@jabber.org')).toBeInTheDocument();
  });

  it('leaves handles out of the request when they were not touched', async () => {
    const user = userEvent.setup();
    renderForm({ person });

    const body = await submit(user, enMessages.people.form.save);

    expect(body).not.toHaveProperty('imHandles');
  });

  it('keeps the other handles intact when one is edited', async () => {
    const user = userEvent.setup();
    renderForm({ person });

    await user.click(imSection().getAllByRole('button', { name: 'Edit' })[0]);
    const input = imSection().getByLabelText('Username or phone number');
    await user.clear(input);
    await user.type(input, '@lovelace');
    await user.click(imSection().getByRole('button', { name: 'Save' }));

    const body = await submit(user, enMessages.people.form.save);

    expect(body.imHandles).toEqual([
      { id: 'im-1', protocol: 'telegram', handle: '@lovelace' },
      { id: 'im-2', protocol: 'xmpp', handle: 'ada@jabber.org' },
    ]);
    expect(updatePersonSchema.safeParse(body).error).toBeUndefined();
  });

  it('sends an empty list when the last handle is removed', async () => {
    const user = userEvent.setup();
    renderForm({ person: { ...person, imHandles: [person.imHandles[0]] } });

    await user.click(imSection().getByRole('button', { name: 'Remove' }));
    const body = await submit(user, enMessages.people.form.save);

    expect(body.imHandles).toEqual([]);
  });

  it('creates a person with a handle, storing a typed protocol like the listed one', async () => {
    const user = userEvent.setup();
    renderForm({ mode: 'create' });

    await user.type(document.getElementById('name') as HTMLInputElement, 'Ada');
    await user.selectOptions(
      document.getElementById('relationshipToUserId') as HTMLSelectElement,
      'rt-1'
    );
    await user.click(imSection().getByRole('button', { name: '+ Add' }));
    const protocol = imSection().getByRole('combobox');
    await user.clear(protocol);
    await user.type(protocol, 'Signal');
    await user.type(imSection().getByLabelText('Username or phone number'), '+15550100');
    await user.click(imSection().getByRole('button', { name: 'Add' }));

    const body = await submit(user, enMessages.people.form.create);

    expect(body.imHandles).toEqual([{ protocol: 'signal', handle: '+15550100' }]);
    expect(createPersonSchema.safeParse(body).error).toBeUndefined();
  });
});

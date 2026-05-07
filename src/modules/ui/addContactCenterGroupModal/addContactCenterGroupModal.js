import LightningModal from 'lightning/modal';
import { track } from 'lwc';

/**
 * Add Contact Center Group modal.
 * Opened imperatively via AddContactCenterGroupModal.open({ size, label }).
 * Contains: API Name, Description, Amazon Connect Routing Profile radio,
 * Default Outbound Queue combobox, Associated Queue dual listbox,
 * and a Chat Concurrency counter.
 */
export default class AddContactCenterGroupModal extends LightningModal {
    apiName = 'ContactCenterGroup';
    description = 'Connect Center group';
    selectedRadio = 'autoCreate';
    selectedQueue = 'basicOutboundQueue';
    selectedOptions = ['emailQueue', 'voiceQueue'];

    @track chatConcurrency = 0;
    @track showConcurrencyTooltip = false;

    static MIN_VALUE_NO_CHAT = 0;
    static MIN_VALUE_CHAT = 1;
    static MAX_VALUE_CHAT = 10;

    get radioOptions() {
        return [
            {
                label: 'Automatically create the Amazon Connect routing profile(Recommended)',
                value: 'autoCreate',
            },
            {
                label: 'Select and existing Amazon Connect routing profile',
                value: 'selectExisting',
            },
        ];
    }

    get queueOptions() {
        return [
            { label: 'BasicOutboundQueue', value: 'basicOutboundQueue' },
            { label: 'PremiumOutboundQueue', value: 'premiumOutboundQueue' },
            { label: 'StandardOutboundQueue', value: 'standardOutboundQueue' },
        ];
    }

    get dualListboxOptions() {
        return [
            { label: 'Queue 1', value: 'queue1' },
            { label: 'Queue 2', value: 'queue2' },
            { label: 'Queue 3', value: 'queue3' },
            { label: 'Chat Queue 1', value: 'chatQueue1' },
            { label: 'Email Queue', value: 'emailQueue' },
            { label: 'Voice Queue', value: 'voiceQueue' },
        ];
    }

    /** True when no chat queues are in the selected list — disables the counter. */
    get isChatConcurrencyDisabled() {
        return !this.selectedOptions.some((v) => v.startsWith('chatQueue'));
    }

    /** CSS class string for the counter pill, adding a disabled modifier when needed. */
    get counterClass() {
        return this.isChatConcurrencyDisabled
            ? 'my-counter my-counter_disabled'
            : 'my-counter';
    }

    handleApiNameChange(event) {
        this.apiName = event.detail.value;
    }

    handleDescriptionChange(event) {
        this.description = event.detail.value;
    }

    handleRadioChange(event) {
        this.selectedRadio = event.detail.value;
    }

    handleQueueChange(event) {
        this.selectedQueue = event.detail.value;
    }

    handleDualListboxChange(event) {
        this.selectedOptions = event.detail.value;
        // When a chat queue is added and concurrency is below the minimum, bump it up.
        if (!this.isChatConcurrencyDisabled && this.chatConcurrency < AddContactCenterGroupModal.MIN_VALUE_CHAT) {
            this.chatConcurrency = AddContactCenterGroupModal.MIN_VALUE_CHAT;
        }
    }

    showTooltip() {
        this.showConcurrencyTooltip = true;
    }

    hideTooltip() {
        this.showConcurrencyTooltip = false;
    }

    handleDecrement() {
        const min = this.isChatConcurrencyDisabled
            ? AddContactCenterGroupModal.MIN_VALUE_NO_CHAT
            : AddContactCenterGroupModal.MIN_VALUE_CHAT;
        if (this.chatConcurrency > min) {
            this.chatConcurrency -= 1;
        }
    }

    handleIncrement() {
        if (this.chatConcurrency < AddContactCenterGroupModal.MAX_VALUE_CHAT) {
            this.chatConcurrency += 1;
        }
    }

    handleCancel() {
        this.close('cancel');
    }

    handleSave() {
        this.close({
            action: 'save',
            data: {
                apiName: this.apiName,
                description: this.description,
                selectedRadio: this.selectedRadio,
                selectedQueue: this.selectedQueue,
                selectedOptions: this.selectedOptions,
                chatConcurrency: this.chatConcurrency,
            },
        });
    }
}

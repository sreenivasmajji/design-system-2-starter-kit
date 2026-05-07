import LightningModal from 'lightning/modal';
import { api, track } from 'lwc';

/**
 * Direct SIP modal — step 2 of "Add Contact Center Group".
 * Receives the step-1 data via @api properties.
 * Contains: Scoped Notification and Chat Concurrency counter.
 * Opened imperatively via DirectSipModal.open({ size, label, stepOneData }).
 */
export default class DirectSipModal extends LightningModal {
    /** Data passed forward from step 1 */
    @api stepOneData = {};

    @track concurrencyValue = 1;

    static MIN_VALUE = 1;
    static MAX_VALUE = 99;

    handleDecrement() {
        if (this.concurrencyValue > DirectSipModal.MIN_VALUE) {
            this.concurrencyValue -= 1;
        }
    }

    handleIncrement() {
        if (this.concurrencyValue < DirectSipModal.MAX_VALUE) {
            this.concurrencyValue += 1;
        }
    }

    handleBack() {
        this.close('back');
    }

    handleCancel() {
        this.close('cancel');
    }

    handleSave() {
        this.close({
            action: 'save',
            data: {
                ...this.stepOneData,
                chatConcurrency: this.concurrencyValue,
            },
        });
    }
}

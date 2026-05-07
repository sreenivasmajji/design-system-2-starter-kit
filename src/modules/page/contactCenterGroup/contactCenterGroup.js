import { LightningElement, track } from 'lwc';
import AddContactCenterGroupModal from 'ui/addContactCenterGroupModal';

export default class ContactCenterGroup extends LightningElement {
    @track result = null;

    async handleOpenModal() {
        const outcome = await AddContactCenterGroupModal.open({
            size: 'small',
            label: 'Add Contact Center Group',
        });

        if (outcome && outcome.action === 'save') {
            this.result = outcome.data;
        }
    }
}

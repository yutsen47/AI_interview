document.querySelectorAll('[data-job-search]').forEach((input) => {
    input.addEventListener('input', () => {
        const query = input.value.trim().toLocaleLowerCase();
        document.querySelectorAll('[data-job-card]').forEach((card) => {
            card.hidden = !card.textContent.toLocaleLowerCase().includes(query);
        });
    });
});

document.querySelectorAll('[data-select-job]').forEach((button) => {
    button.addEventListener('click', () => {
        const selectedJob = document.querySelector('[data-selected-job]');
        const status = document.querySelector('[data-setup-status]');
        if (selectedJob) {
            selectedJob.value = button.dataset.selectJob;
        }
        if (status) {
            status.textContent = '已選擇示意職缺；此展示不會建立應徵資料。';
        }
    });
});

const resumeInput = document.querySelector('[data-resume-file]');
if (resumeInput) {
    resumeInput.addEventListener('change', () => {
        const fileLabel = document.querySelector('[data-resume-name]');
        const file = resumeInput.files && resumeInput.files[0];
        if (fileLabel) {
            fileLabel.textContent = file ? `已選擇：${file.name}（僅本機展示，不會上傳）` : '尚未選擇履歷';
        }
    });
}

const candidateForm = document.querySelector('[data-candidate-form]');
if (candidateForm) {
    candidateForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const status = document.querySelector('[data-setup-status]');
        const selectedJob = document.querySelector('[data-selected-job]');
        if (status) {
            status.textContent = selectedJob && selectedJob.value !== '請從職缺列表選擇'
                ? '準備流程示意完成；下一步為閱讀面試資料同意內容。未啟動實際面試。'
                : '請先從職缺列表選擇示意職缺。';
        }
    });
}

document.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('[data-language]').forEach((option) => {
            const active = option === button;
            option.classList.toggle('is-active', active);
            option.setAttribute('aria-pressed', String(active));
        });
        const aiTurn = document.querySelector('[data-transcript-ai]');
        const candidateTurn = document.querySelector('[data-transcript-candidate]');
        if (aiTurn && candidateTurn) {
            const english = button.dataset.language === 'en-US';
            aiTurn.textContent = english
                ? 'Could you share an example of how you worked with a team to solve a problem?'
                : '可以分享一次你如何和團隊合作，並解決遇到的問題嗎？';
            candidateTurn.textContent = english
                ? 'I worked with design and engineering partners to clarify the requirements and divide the work.'
                : '我曾在專案中和設計、工程夥伴一起整理需求，再拆分工作項目。';
        }
    });
});

let observationStopped = false;
const observationConsent = document.querySelector('[data-facial-consent]');
const observationLabel = document.querySelector('[data-observation-label]');
const observationState = document.querySelector('[data-observation-state]');
const stopObservationButton = document.querySelector('[data-stop-observation]');

const updateObservationState = () => {
    if (!observationConsent || !observationLabel || !observationState) {
        return;
    }

    const cameraButton = document.querySelector('[data-toggle-state="camera"]');
    const cameraOn = cameraButton && cameraButton.getAttribute('aria-pressed') === 'true';
    const message = !observationConsent.checked
        ? '未另行同意，未啟動觀察（示意）'
        : observationStopped
            ? '已停止觀察（示意）'
            : !cameraOn
                ? '鏡頭關閉，已暫停取樣（示意）'
                : '觀察中（示意；未實際取樣）';

    observationLabel.textContent = message;
    observationState.classList.toggle('is-paused', !observationConsent.checked || observationStopped || !cameraOn);
    if (stopObservationButton) {
        stopObservationButton.disabled = !observationConsent.checked || observationStopped;
    }
};

observationConsent?.addEventListener('change', updateObservationState);

document.querySelectorAll('[data-toggle-state]').forEach((button) => {
    button.addEventListener('click', () => {
        const kind = button.dataset.toggleState;
        const isOn = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(isOn));
        button.classList.toggle('is-on', isOn);
        const label = document.querySelector(`[data-toggle-label="${kind}"]`);
        if (label) {
            label.textContent = `${kind === 'mic' ? '麥克風' : '攝影機'}示意：${isOn ? '開啟' : '關閉'}`;
        }
        if (kind === 'camera') {
            updateObservationState();
        }
    });
});

document.querySelectorAll('[data-stop-observation]').forEach((button) => {
    button.addEventListener('click', () => {
        observationStopped = true;
        button.setAttribute('aria-pressed', 'true');
        button.textContent = '已停止觀察（示意）';
        updateObservationState();
    });
});

const endSession = document.querySelector('[data-end-session]');
if (endSession) {
    const states = ['ended', 'processing', 'complete'];
    const messages = {
        ended: '面試結束（示意）。實際流程會保存錄影（如有）並整理分析資料。',
        processing: '報告處理中（示意）：影片保存與 AI 分析完成後，系統再儲存報告。',
        complete: '面試完成提示（示意）。本頁沒有保存實際資料。',
    };
    let current = -1;
    endSession.addEventListener('click', () => {
        current = Math.min(current + 1, states.length - 1);
        const state = states[current];
        document.querySelectorAll('[data-end-state]').forEach((item) => {
            item.classList.toggle('is-current', item.dataset.endState === state);
        });
        const message = document.querySelector('[data-end-message]');
        if (message) {
            message.textContent = messages[state];
        }
        endSession.textContent = current === states.length - 1 ? '已完成（示意）' : '下一狀態（示意）';
    });
}

document.querySelectorAll('[data-role-tab]').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('[data-role-tab]').forEach((tab) => {
            const active = tab === button;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('[data-role-view]').forEach((view) => {
            view.hidden = view.dataset.roleView !== button.dataset.roleTab;
        });
    });
});

document.querySelectorAll('[data-enterprise-tab]').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('[data-enterprise-tab]').forEach((tab) => {
            const active = tab === button;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('[data-enterprise-view]').forEach((view) => {
            view.hidden = view.dataset.enterpriseView !== button.dataset.enterpriseTab;
        });
    });
});

document.querySelectorAll('[data-show-role]').forEach((link) => {
    link.addEventListener('click', () => {
        const roleTab = document.querySelector(`[data-role-tab="${link.dataset.showRole}"]`);
        roleTab?.click();
    });
});

document.querySelectorAll('[data-admin-tab]').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('[data-admin-tab]').forEach((tab) => {
            const active = tab === button;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('[data-admin-view]').forEach((view) => {
            view.hidden = view.dataset.adminView !== button.dataset.adminTab;
        });
    });
});

document.querySelectorAll('.mode-switch button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.classList.contains('is-active')));
    button.addEventListener('click', () => {
        document.querySelectorAll('.mode-switch button').forEach((option) => {
            const active = option === button;
            option.classList.toggle('is-active', active);
            option.setAttribute('aria-pressed', String(active));
        });
    });
});

document.querySelectorAll('.demo-action').forEach((button) => {
    button.addEventListener('click', () => {
        const message = document.querySelector('[data-demo-notice]');
        if (message) {
            message.textContent = '此為展示介面；操作未連接資料庫或後端。';
            message.hidden = false;
        }
    });
});

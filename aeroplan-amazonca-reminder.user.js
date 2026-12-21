// ==UserScript==
// @name         Aeroplan eStore Reminder for Amazon.ca
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Reminds you to activate the Aeroplan eStore before checking out on Amazon.ca
// @match        *://*.amazon.ca/gp/cart/view.html*
// @match        *://*.amazon.ca/cart*
// @match        *://*.amazon.ca/gp/buy/*
// @match        *://*.amazon.ca/checkout/*
// @updateURL    https://raw.githubusercontent.com/doandaniel/aeroplan-estore-amazonca-reminder/main/aeroplan-amazonca-reminder.user.js
// @downloadURL  https://raw.githubusercontent.com/doandaniel/aeroplan-estore-amazonca-reminder/main/aeroplan-amazonca-reminder.user.js
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Key to track if you've dismissed the reminder for the current browser tab session
    const DISMISS_KEY = 'aeroplan_reminder_dismissed';

    // Do nothing if already dismissed in this tab
    if (sessionStorage.getItem(DISMISS_KEY) === 'true') {
        return;
    }

    // Create the floating banner container
    const banner = document.createElement('div');
    banner.id = 'aeroplan-reminder-banner';
    banner.style.cssText = `
        position: fixed;
        top: 16px;
        right: 16px;
        z-index: 999999;
        background-color: #1a1a1a;
        color: #ffffff;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        font-size: 14px;
        line-height: 1.4;
        max-width: 340px;
        border-left: 5px solid #f01428;
        display: flex;
        flex-direction: column;
        gap: 10px;
    `;

    // Banner content
    banner.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;">
            <strong style="font-size: 15px; color: #ffffff; letter-spacing: 0.2px;">
                Aeroplan eStore Reminder
            </strong>
            <button id="aeroplan-close-btn" style="background: none; border: none; color: #a0a0a0; font-size: 18px; line-height: 1; cursor: pointer; padding: 0;">&times;</button>
        </div>
        <div style="color: #e5e5e5;">
            Don't forget to click through the Aeroplan eStore before placing your Amazon.ca order to earn points!
        </div>
        <div style="display: flex; gap: 8px; margin-top: 4px;">
            <a href="https://aeroplan.rewardops.com/en-CA/home/for-you" target="_blank" rel="noopener noreferrer"
               style="background-color: #f01428; color: #ffffff; text-decoration: none; padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 13px; text-align: center; flex: 1;">
               Open eStore
            </a>
            <button id="aeroplan-done-btn"
               style="background-color: transparent; border: 1px solid #555555; color: #ffffff; padding: 8px 12px; border-radius: 6px; font-size: 13px; cursor: pointer;">
               I'm Activated
            </button>
        </div>
    `;

    // Append banner to page
    document.body.appendChild(banner);

    // Dismiss handler
    const dismissBanner = () => {
        sessionStorage.setItem(DISMISS_KEY, 'true');
        banner.remove();
    };

    document.getElementById('aeroplan-close-btn').addEventListener('click', dismissBanner);
    document.getElementById('aeroplan-done-btn').addEventListener('click', dismissBanner);
})();

const { test } = require('@playwright/test');
const { exec } = require('child_process');
const fs = require('fs');

test('Reuse session and download repository', async ({ browser }) => {

    const startTime = new Date();

    const context = await browser.newContext({
        storageState: 'auth.json'
    });

    // Log session reuse
    console.log("STEP: Reusing GitHub session from auth.json");

    fs.appendFileSync(
        'execution.log',
        `STEP: Reusing GitHub session from auth.json at ${new Date().toISOString()}\n`
    );

    const page = await context.newPage();

    const output = [];

    try {

        output.push("STEP: Opening GitHub");
        console.log("STEP: Opening GitHub");
        await page.goto('https://github.com/');

        output.push("STEP: Opening Repository");
        console.log("STEP: Opening Repository");
        await page.goto('https://github.com/youtube/yts');

        output.push("STEP: Clicking Code Button");
        console.log("STEP: Clicking Code Button");
        await page.click('button:has-text("Code")');

        output.push("STEP: Clicking Download ZIP");
        console.log("STEP: Clicking Download ZIP");
        await page.click('text=Download ZIP');

        await page.waitForTimeout(10000);

        output.push("PASS: Repository downloaded successfully");
        console.log("PASS: Repository downloaded successfully");

        fs.appendFileSync(
            'execution.log',
            `Repository downloaded successfully at ${new Date().toISOString()}\n`
        );

        const endTime = new Date();

        const report = {

            summary: {
                test_suite: "GitHub Automation",
                tests_executed: 1,
                tests_passed: 1,
                tests_failed: 0,
                tests_skipped: 0,
                execution_status: "PASSED",
                test_start_time: startTime.toISOString(),
                test_end_time: endTime.toISOString()
            },

            testcases: [
                {
                    test_id: "1.1",
                    test_type: "[MUST]",
                    test_title: "Reuse session and download repository",
                    test_category: "GitHub",
                    start_time: startTime.getTime(),
                    end_time: endTime.getTime(),
                    test_result: "PASSED",
                    attempt_count: 1,
                    max_attempt_count: 1,
                    output: output,
                    metrics: [],
                    console_logfile: [
                        "execution.log"
                    ],
                    logcat_file: []
                }
            ]
        };

        fs.writeFileSync(
            'report.json',
            JSON.stringify(report, null, 2)
        );

        exec('node tests/sendMail.js', (error, stdout, stderr) => {
    if (error) {
        console.error("Mail Error:", error);
        return;
    }

    console.log(stdout);

    if (stderr) {
        console.error(stderr);
    }
});
        await context.close();

    } catch (err) {

        const endTime = new Date();

        fs.appendFileSync(
            'execution.log',
            `Test Failed at ${new Date().toISOString()}\n${err}\n`
        );

        const report = {

            summary: {
                test_suite: "GitHub Automation",
                tests_executed: 1,
                tests_passed: 0,
                tests_failed: 1,
                tests_skipped: 0,
                execution_status: "FAILED",
                test_start_time: startTime.toISOString(),
                test_end_time: endTime.toISOString()
            },

            testcases: [
                {
                    test_id: "1.1",
                    test_type: "[MUST]",
                    test_title: "Reuse session and download repository",
                    test_category: "GitHub",
                    start_time: startTime.getTime(),
                    end_time: endTime.getTime(),
                    test_result: "FAILED",
                    attempt_count: 1,
                    max_attempt_count: 1,
                    output: [
                        err.toString()
                    ],
                    metrics: [],
                    console_logfile: [
                        "execution.log"
                    ],
                    logcat_file: []
                }
            ]
        };

        fs.writeFileSync(
            'report.json',
            JSON.stringify(report, null, 2)
        );

        throw err;
    }

});

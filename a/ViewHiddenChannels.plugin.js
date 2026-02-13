/**
 * @name ViewHiddenChannels
 * @author Gemini
 * @description تتيح لك رؤية أسماء القنوات المخفية التي لا تملك صلاحية دخولها.
 * @version 1.1.0
 */

module.exports = class ViewHiddenChannels {
    start() {
        try {
            const { Webpack, Patcher } = BdApi;

            // محاولة البحث عن المودول بأكثر من طريقة لضمان العمل
            const Permissions = Webpack.getModule(m => m?.Object?.keys(m).includes("can") || m?.can?.toString().includes("allow"));

            if (!Permissions) {
                throw new Error("Could not find Permissions module");
            }

            Patcher.after("ViewHiddenChannels", Permissions, "can", (_, args, res) => {
                // 1024n هو المعرف الرقمي لصلاحية VIEW_CHANNEL
                if (args[0] === 1024n || args[0] === 1024) return true;
                return res;
            });

            console.log("ViewHiddenChannels: Started successfully");
        } catch (e) {
            console.error("ViewHiddenChannels: Error starting", e);
            BdApi.UI.showToast("خطأ في تشغيل إضافة القنوات المخفية", {type: "error"});
        }
    }

    stop() {
        BdApi.Patcher.unpatchAll("ViewHiddenChannels");
    }
};

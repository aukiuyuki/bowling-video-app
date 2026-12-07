const isMobile =
    /Android|iPhone|iPad|iPod/i.test(
        navigator.userAgent
    );

if (isMobile) {
    document.getElementById("mobileArea").style.display = "block";
    document.getElementById("pcArea").style.display = "none";
}
else {
    document.getElementById("mobileArea").style.display = "none";
    document.getElementById("pcArea").style.display = "block";
}

const videoFile =
    document.getElementById("videoFile");

const uploadedVideo =
    document.getElementById("uploadedVideo");

videoFile.addEventListener(
    "change",
    function () {

        const file = this.files[0];

        if (file) {

            const url =
                URL.createObjectURL(file);

            uploadedVideo.src = url;
        }
    }
);
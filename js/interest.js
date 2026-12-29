// CST-120 Milestone 7
// jQuery 3.7.1 - MIT License
// Shows and hides additional hobbies.

$("#hobby-toggle").click(function () {

    if ($("#hobby-details").prop("hidden")) {

        $("#hobby-details").prop("hidden", false).show();

        $(this).text("Show Less");
        $(this).attr("aria-expanded", "true");

    } else {

        $("#hobby-details").hide().prop("hidden", true);

        $(this).text("Show More");
        $(this).attr("aria-expanded", "false");

    }

});
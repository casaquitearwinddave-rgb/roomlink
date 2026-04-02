function save_room() {
    let roomData = {
        boarding_house_id: $("#boarding_house_id").val(),
        rooms_type: $("#room_type").val(),
        capacity: $("#capacity").val(),
        amenities: $("#amenities").val(),
        price_per_month: $("#price_per_month").val(),
        availability_status: $("#availability_status").val()
    };

    $.post("../php/rooms/save.php", roomData, function(data){
        alert(data);
        get_rooms();
        $("#rooms")[0].reset();
    });
}

function openEditRoom(room_id, boarding_house_id, rooms_type, capacity, amenities, price, status){
    $("#edit_room_id").val(room_id);
    $("#edit_boarding_house_id").val(boarding_house_id);
    $("#edit_room_type").val(rooms_type);
    $("#edit_capacity").val(capacity);
    $("#edit_amenities").val(amenities);
    $("#edit_price_per_month").val(price);
    $("#edit_availability_status").val(status);

    let modal = new bootstrap.Modal(document.getElementById('editRoomModal'));
    modal.show();
}

function update_room(){
    let roomData = {
        room_id: $("#edit_room_id").val(),
        boarding_house_id: $("#edit_boarding_house_id").val(),
        rooms_type: $("#edit_room_type").val(),
        capacity: $("#edit_capacity").val(),
        amenities: $("#edit_amenities").val(),
        price_per_month: $("#edit_price_per_month").val(),
        availability_status: $("#edit_availability_status").val()
    };

    $.post("../php/rooms/update.php", roomData, function(data){
        alert(data);
        get_rooms();

        let modalEl = document.getElementById('editRoomModal');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
}

function delete_room() {
    let id = $("#delete_room_id").val();

    $.post("../php/rooms/delete.php", { room_id: id }, function(data){
        alert(data);
        get_rooms();

        let modalEl = document.getElementById('deleteRoomModal');
        let modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    });
}

function openDeleteRoom(id){
    $("#delete_room_id").val(id);

    let modal = new bootstrap.Modal(document.getElementById('deleteRoomModal'));
    modal.show();
}

function get_rooms(){
    $.get("../php/rooms/display.php", function(data){
        let rooms = JSON.parse(data);
        let tableData = "";

        rooms.forEach(room => {
            tableData += `
            <tr>
                <td>${room.room_id}</td>
                <td>${room.boarding_house_id}</td>
                <td>${room.rooms_type}</td>
                <td>${room.capacity}</td>
                <td>${room.amenities}</td>
                <td>${room.price_per_month}</td>
                <td>${room.availability_status}</td>
                <td>
                    <button class="btn btn-primary btn-sm"
                        onclick="openEditRoom(
                            ${room.room_id},
                            '${room.boarding_house_id}',
                            '${room.rooms_type}',
                            '${room.capacity}',
                            '${room.amenities}',
                            '${room.price_per_month}',
                            '${room.availability_status}'
                        )">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="openDeleteRoom(${room.room_id})">
                        Delete
                    </button>
                </td>
            </tr>`;
        });

        $("#tb_rooms").html(tableData);
    });
}

$(document).ready(function(){
    get_rooms();

    $("#rooms").submit(function(e){
        e.preventDefault();
        save_room();
    });
});
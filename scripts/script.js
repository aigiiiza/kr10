document.getElementById('burger').onclick = function () {
    document.getElementById('menu').classList.add('open');
}

document.querySelectorAll('#menu *').forEach((item) => {
    item.onclick = () => {
        document.getElementById('menu').classList.remove('open');
    }
})

$(document).ready(function() {
    const $popup = $('.popup-overlay');
    const $submitBtn = $('#submit-order');
    const $loader = $('.loader');
    const inputs = [
        { element: $('#order-item'), errorMessage: 'Введите что вы хотите заказать', fieldName: 'product' },
        { element: $('#user-name'), errorMessage: 'Введите ваше имя', fieldName: 'name' },
        { element: $('#user-phone'), errorMessage: 'Введите ваш телефон', fieldName: 'phone' }
    ];

    $('.popup-close-btn').click(function() {
        $popup.fadeOut();
    });

    $submitBtn.on('click', function() {
        let isValid = true;

        $.each(inputs, function(_, input) {
            input.element.removeClass('invalid');
            input.element.next('.error-input').hide();
        });

        $.each(inputs, function(_, input) {
            if (!input.element.val().trim()) {
                input.element.addClass('invalid');
                input.element.next('.error-input')
                    .text(input.errorMessage)
                    .show();
                isValid = false;
            }
        });

        if (isValid) {
            const formData = {
                product: $('#order-item').val().trim(),
                name: $('#user-name').val().trim(),
                phone: $('#user-phone').val().trim()
            };

            $loader.css('display', 'flex');
            $submitBtn.prop('disabled', true);

            $.ajax({
                url: 'https://testologia.ru/checkout',
                method: 'POST',
                dataType: 'json',
                data: formData,
                success: function(response) {
                    if (response.success === 1) {
                        $popup.fadeIn();
                        $('#order-item, #user-name, #user-phone').val('');
                    } else {
                        alert('Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ.');
                    }
                },
                complete: function() {
                    // Скрываем лоадер и разблокируем кнопку
                    $loader.css('display', 'none');
                    $submitBtn.prop('disabled', false);
                }
            });
        }
    });

    $.each(inputs, function(_, input) {
        input.element.on('input', function() {
            if ($(this).val().trim()) {
                $(this).removeClass('invalid');
                $(this).next('.error-input').hide();
            }
        });
    });
});
